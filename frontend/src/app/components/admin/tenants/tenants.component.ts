import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/api.service';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-tenants',
  standalone: true,
  imports: [CommonModule, AdminSidebarComponent],
  template: `
    <div class="admin-layout bg-gray-50/50">
      <app-admin-sidebar></app-admin-sidebar>
      <main class="overflow-auto scrollbar-hide">
        <div class="p-8 lg:p-12 max-w-[1600px] mx-auto">
          <!-- Header Matrix -->
          <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
            <div>
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Resident Directory</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Personnel Registry</h1>
            </div>
          </div>

          <!-- Tenants Matrix -->
          <div class="card p-0 border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.03)] overflow-hidden fade-in-up stagger-1">
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead>
                  <tr class="bg-gray-50/50">
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Full Legal Name</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Contact Matrix</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Registration</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Status</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-right">Access Control</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-50">
                  @for (tenant of tenants(); track tenant.id) {
                    <tr class="hover:bg-gray-50/40 transition-colors group">
                      <td class="px-8 py-6">
                        <div class="flex items-center gap-4">
                          <div class="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center text-sm font-bold shadow-xl shadow-primary/10">
                            {{ tenant.first_name?.[0] }}{{ tenant.last_name?.[0] }}
                          </div>
                          <div class="min-w-0">
                            <span class="text-sm font-bold text-primary italic font-serif" style="font-family:'Playfair Display',serif">{{ tenant.first_name }} {{ tenant.last_name }}</span>
                          </div>
                        </div>
                      </td>
                      <td class="px-8 py-6">
                        <div class="flex flex-col">
                          <span class="text-xs font-medium text-primary">{{ tenant.email }}</span>
                          <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">{{ tenant.phone || 'NO SECURE LINE' }}</span>
                        </div>
                      </td>
                      <td class="px-8 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ tenant.created_at | date:'MMM d, y' }}</td>
                      <td class="px-8 py-6">
                        <span class="px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest shadow-sm"
                              [class]="tenant.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'">
                          {{ tenant.is_active ? 'Authorized' : 'Restricted' }}
                        </span>
                      </td>
                      <td class="px-8 py-6 text-right">
                        <button (click)="toggleStatus(tenant)"
                                class="px-4 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest border transition-all"
                                [class]="tenant.is_active ? 'border-rose-100 text-rose-500 hover:bg-rose-50' : 'border-emerald-100 text-emerald-500 hover:bg-emerald-50'">
                          {{ tenant.is_active ? 'Revoke Access' : 'Restore Access' }}
                        </button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class AdminTenantsComponent implements OnInit {
  tenants = signal<any[]>([]);

  constructor(private adminService: AdminService) { }

  ngOnInit() {
    this.adminService.getTenants().subscribe(t => this.tenants.set(t));
  }

  toggleStatus(tenant: any) {
    this.adminService.updateTenant(tenant.id, { is_active: !tenant.is_active }).subscribe(() => {
      this.tenants.update(t => t.map(x => x.id === tenant.id ? { ...x, is_active: !x.is_active } : x));
    });
  }
}
