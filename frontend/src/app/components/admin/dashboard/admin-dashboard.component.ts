import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../services/api.service';
import { DashboardStats, Booking } from '../../../models';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, AdminSidebarComponent],
  template: `
    <div class="admin-layout bg-gray-50/50">
      <app-admin-sidebar></app-admin-sidebar>

      <main class="overflow-auto scrollbar-hide">
        <div class="p-8 lg:p-12 max-w-[1600px] mx-auto">
          <!-- Header -->
          <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
            <div>
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Portfolio Intelligence</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Management Overview</h1>
            </div>
            <div class="flex items-center gap-4">
              <div class="px-5 py-2.5 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center gap-3">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Real-time Data Stream</span>
              </div>
            </div>
          </div>

          @if (loading()) {
            <div class="flex flex-col items-center justify-center py-32 space-y-4">
              <div class="w-10 h-10 border-2 border-gray-100 border-t-accent rounded-full animate-spin"></div>
              <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Syncing Matrix...</div>
            </div>
          } @else {
            <!-- Executive Intelligence Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              @for (stat of kpiCards(); track stat.label) {
                <div class="card p-8 group hover:border-accent/40 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] border-none transition-all fade-in-up" [class]="'stagger-' + ($index + 1)">
                  <div class="flex items-center justify-between mb-6">
                    <div class="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110" 
                         [style.background]="stat.color">
                      <span class="material-icons text-white text-xl">{{ stat.icon }}</span>
                    </div>
                    <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ stat.label }}</span>
                  </div>
                  <div class="text-4xl font-bold text-primary italic mb-2" style="font-family:'Playfair Display',serif">{{ stat.value }}</div>
                  @if (stat.sub) {
                    <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{{ stat.sub }}</div>
                  }
                </div>
              }
            </div>

            <div class="grid lg:grid-cols-12 gap-8 mb-12">
              <!-- Occupancy Matrix -->
              <div class="lg:col-span-5 card p-10 border-none shadow-[0_30px_60px_-20px_rgba(0,0,0,0.05)] fade-in-up stagger-3">
                <div class="flex items-center justify-between mb-10">
                  <h3 class="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Capacity Distribution</h3>
                  <span class="material-icons text-gray-200">analytics</span>
                </div>
                <div class="space-y-8">
                  @for (item of occupancyItems(); track item.label) {
                    <div class="group">
                      <div class="flex justify-between items-end mb-3">
                        <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{{ item.label }}</span>
                        <span class="text-xs font-bold text-primary italic transition-all group-hover:scale-110">{{ item.count }} <span class="text-gray-400 text-[10px] font-normal tracking-wide not-italic ml-1">UNITS</span></span>
                      </div>
                      <div class="h-1.5 rounded-full bg-gray-50 overflow-hidden">
                        <div class="h-full rounded-full transition-all duration-1000 ease-out"
                             [style.width.%]="item.pct" [style.background]="item.color"></div>
                      </div>
                    </div>
                  }
                </div>
              </div>

              <!-- Revenue Streams -->
              <div class="lg:col-span-7 card p-10 border-none shadow-[0_30px_60px_-20px_rgba(0,0,0,0.05)] fade-in-up stagger-4">
                <div class="flex items-center justify-between mb-10">
                  <h3 class="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Financial Performance</h3>
                  <div class="flex gap-2">
                    <span class="w-2 h-2 rounded-full bg-accent"></span>
                    <span class="w-2 h-2 rounded-full bg-accent/30"></span>
                  </div>
                </div>
                <div class="grid sm:grid-cols-2 gap-6">
                  <div class="p-8 rounded-[2rem] bg-gray-50/80 border border-gray-100 group hover:border-accent/30 transition-all">
                    <div class="w-10 h-10 rounded-xl bg-white mb-6 flex items-center justify-center shadow-sm">
                      <span class="material-icons text-accent">trending_up</span>
                    </div>
                    <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">Projected Monthly Yield</div>
                    <div class="text-3xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">
                      \${{ stats()?.monthly_revenue | number:'1.0-0' }}
                    </div>
                  </div>
                  <div class="p-8 rounded-[2rem] bg-primary border border-white/5 group hover:border-accent/40 transition-all text-white shadow-xl shadow-primary/20">
                    <div class="w-10 h-10 rounded-xl bg-white/10 mb-6 flex items-center justify-center">
                      <span class="material-icons text-accent">account_balance_wallet</span>
                    </div>
                    <div class="text-[9px] font-bold text-white/50 uppercase tracking-widest mb-2">Total Capital Managed</div>
                    <div class="text-3xl font-bold text-white italic" style="font-family:'Playfair Display',serif">
                      \${{ stats()?.total_revenue | number:'1.0-0' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Recent Lease Requests -->
            <div class="card p-0 border-none shadow-[0_30px_60px_-20px_rgba(0,0,0,0.05)] overflow-hidden fade-in-up stagger-5">
              <div class="flex items-center justify-between p-8 border-b border-gray-50">
                <h3 class="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Pending Registrations</h3>
                <a routerLink="/admin/bookings" class="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline">Full Registry</a>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left">
                  <thead>
                    <tr class="bg-gray-50/50">
                      <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Applicant</th>
                      <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Assigned Unit</th>
                      <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Arrival Date</th>
                      <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Valuation</th>
                      <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Decision</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-50">
                    @for (b of recentBookings(); track b.id) {
                      <tr class="hover:bg-gray-50/40 transition-colors group">
                        <td class="px-8 py-6">
                          <div class="flex items-center gap-4">
                            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">
                              {{ b.user_name?.[0] }}
                            </div>
                            <span class="font-bold text-primary italic text-sm" style="font-family:'Playfair Display',serif">{{ b.user_name }}</span>
                          </div>
                        </td>
                        <td class="px-8 py-6">
                          <div class="flex flex-col">
                            <span class="text-xs font-bold text-primary">{{ b.unit_number }}</span>
                            <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{{ b.tower_name }}</span>
                          </div>
                        </td>
                        <td class="px-8 py-6 text-xs text-gray-500 font-medium">{{ b.start_date | date:'MMM d, y' }}</td>
                        <td class="px-8 py-6 text-sm font-bold text-primary italic" style="font-family:'Playfair Display',serif">\${{ b.monthly_rent | number }}</td>
                        <td class="px-8 py-6">
                          <span class="px-4 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest shadow-sm"
                                [class]="b.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'">
                            {{ b.status }}
                          </span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }
        </div>
      </main>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  stats = signal<DashboardStats | null>(null);
  recentBookings = signal<Booking[]>([]);
  loading = signal(true);
  kpiCards = signal<any[]>([]);
  occupancyItems = signal<any[]>([]);

  constructor(private adminService: AdminService) { }

  ngOnInit() {
    this.adminService.getDashboard().subscribe(data => {
      this.stats.set(data.stats);
      this.recentBookings.set(data.recent_bookings);
      this.loading.set(false);

      const s = data.stats;
      this.kpiCards.set([
        { label: 'Total Units', value: s.total_units, icon: 'apartment', color: '#0f1c2e' },
        { label: 'Available', value: s.available_units, icon: 'check_circle', color: '#059669', sub: `${s.occupancy_rate}% occupied` },
        { label: 'Pending Bookings', value: s.pending_bookings, icon: 'hourglass_empty', color: '#d97706' },
        { label: 'Total Tenants', value: s.total_tenants, icon: 'people', color: '#7c3aed' }
      ]);

      this.occupancyItems.set([
        { label: 'Available', count: s.available_units, pct: s.available_units / s.total_units * 100, color: '#059669' },
        { label: 'Occupied', count: s.occupied_units, pct: s.occupied_units / s.total_units * 100, color: '#0f1c2e' },
        { label: 'Maintenance', count: s.maintenance_units, pct: s.maintenance_units / s.total_units * 100, color: '#d97706' }
      ]);
    });
  }
}
