import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookingService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { Booking } from '../../../models';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container py-12">
      <!-- Concierge Welcome -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
        <div>
          <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Resident Portal</div>
          <h1 class="text-4xl md:text-5xl font-bold text-primary" style="font-family:'Playfair Display',serif">
            Welcome, {{ auth.currentUser()?.first_name }}
          </h1>
          <p class="text-gray-500 mt-4 max-w-lg font-light">Managing your exclusive residence at ResidenceHub.</p>
        </div>
        
        <div class="flex items-center gap-4">
          <div class="px-6 py-3 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center gap-3">
            <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Membership</span>
          </div>
        </div>
      </div>

      <!-- Membership Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        @for (stat of statCards(); track stat.label) {
          <div class="card p-8 group hover:border-accent/30 transition-all fade-in-up" [class]="'stagger-' + ($index + 1)">
            <div class="flex items-center justify-between mb-6">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform" 
                   [style.background]="stat.bg + '10'">
                <span class="material-icons text-xl" [style.color]="stat.bg">{{ stat.icon }}</span>
              </div>
              <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ stat.label }}</span>
            </div>
            <div class="text-4xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">
              {{ stat.value }}
            </div>
          </div>
        }
      </div>

      <div class="grid lg:grid-cols-3 gap-10">
        <!-- Main Activity -->
        <div class="lg:col-span-2">
          <div class="card p-0 overflow-hidden border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] fade-in-up">
            <div class="flex items-center justify-between p-8 border-b border-gray-50">
              <h2 class="text-xl font-bold text-primary" style="font-family:'Playfair Display',serif">Recent Registry Activity</h2>
              <a routerLink="/bookings" class="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline">View History</a>
            </div>

            @if (bookings().length === 0) {
              <div class="text-center py-24 px-10">
                <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span class="material-icons text-4xl text-gray-200">auto_awesome</span>
                </div>
                <h3 class="text-xl font-bold text-primary mb-2" style="font-family:'Playfair Display',serif">No Active Residencies</h3>
                <p class="text-gray-400 text-sm max-w-xs mx-auto mb-8 font-light">Begin your journey by exploring our collection of architectural masterpieces.</p>
                <a routerLink="/flats" class="btn-primary py-4 px-10 rounded-2xl text-[10px] tracking-widest uppercase shadow-xl hover:shadow-primary/20">Browse Directory</a>
              </div>
            } @else {
              <div class="divide-y divide-gray-50">
                @for (booking of bookings().slice(0, 5); track booking.id) {
                  <div class="p-8 flex flex-col sm:flex-row sm:items-center gap-6 group hover:bg-gray-50/50 transition-colors">
                    <div class="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-primary group-hover:bg-black transition-colors shadow-lg">
                      <span class="material-icons text-white/40">apartment</span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-3 mb-1">
                        <span class="text-lg font-bold text-primary italic" style="font-family:'Playfair Display',serif">Unit {{ booking.unit_number }}</span>
                        <span class="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ booking.tower_name }}</span>
                      </div>
                      <div class="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Planned Move-in: {{ booking.start_date | date:'MMMM d, y' }}</div>
                    </div>
                    <div>
                      <span class="px-5 py-2.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-sm"
                            [class]="booking.status === 'approved' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'">
                        {{ booking.status }}
                      </span>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>

        <!-- Sidebar / Concierge Info -->
        <div class="lg:col-span-1 space-y-8 fade-in-up stagger-3">
          <div class="card p-10 bg-primary border-none shadow-[0_30px_60px_-15px_rgba(15,28,46,0.2)] text-white relative overflow-hidden">
            <div class="absolute top-[-20%] right-[-20%] w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
            <h3 class="text-xl font-bold mb-6 relative z-10" style="font-family:'Playfair Display',serif">Support Concierge</h3>
            <p class="text-white/60 text-sm leading-relaxed mb-8 relative z-10 font-light">Need assistance with your residence or lease agreement? Our dedicated team is available 24/7.</p>
            <button class="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all relative z-10"> Contact Management </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class UserDashboardComponent implements OnInit {
  bookings = signal<Booking[]>([]);
  statCards = signal<any[]>([]);

  constructor(public auth: AuthService, private bookingService: BookingService) { }

  ngOnInit() {
    this.bookingService.getAll().subscribe(bookings => {
      this.bookings.set(bookings);
      this.statCards.set([
        { label: 'Total Bookings', value: bookings.length, icon: 'calendar_today', bg: '#0f1c2e' },
        { label: 'Pending', value: bookings.filter(b => b.status === 'pending').length, icon: 'hourglass_empty', bg: '#d97706' },
        { label: 'Approved', value: bookings.filter(b => b.status === 'approved').length, icon: 'check_circle', bg: '#059669' },
        { label: 'Active Leases', value: bookings.filter(b => b.status === 'approved').length, icon: 'home', bg: '#c8a96e' }
      ]);
    });
  }
}
