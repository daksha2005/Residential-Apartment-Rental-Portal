import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookingService } from '../../../services/api.service';
import { Booking } from '../../../models';

@Component({
  selector: 'app-user-bookings',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container py-12 max-w-5xl">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
        <div>
          <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-3">registry history</div>
          <h1 class="text-4xl md:text-5xl font-bold text-primary" style="font-family:'Playfair Display',serif">
            My Bookings
          </h1>
        </div>
        <a routerLink="/flats" class="btn-primary py-4 px-8 rounded-2xl flex items-center gap-3 group">
          <span class="material-icons text-sm">add</span>
          <span class="text-[10px] font-bold uppercase tracking-widest">Request New Lease</span>
        </a>
      </div>

      @if (loading()) {
        <div class="flex flex-col items-center justify-center py-24 space-y-4">
          <div class="w-10 h-10 border-2 border-gray-100 border-t-accent rounded-full animate-spin"></div>
          <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Retrieving Records...</div>
        </div>
      } @else if (bookings().length === 0) {
        <div class="card p-16 text-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border-none">
          <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <span class="material-icons text-6xl text-gray-200">event_busy</span>
          </div>
          <h3 class="text-2xl font-bold text-primary mb-3" style="font-family:'Playfair Display',serif">No Registry Found</h3>
          <p class="text-gray-400 text-sm mb-10 font-light max-w-xs mx-auto">Your journey to luxury begins with a single selection. Browse our premier directory.</p>
          <a routerLink="/flats" class="btn-primary px-10 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest inline-flex shadow-xl shadow-primary/10">Explore Listings</a>
        </div>
      } @else {
        <div class="space-y-6">
          @for (booking of bookings(); track booking.id; let i = $index) {
            <div class="card p-8 flex flex-col md:flex-row md:items-center gap-8 fade-in-up transition-all hover:border-accent/30 group" [class]="'stagger-' + (i % 4 + 1)">
              <!-- Icon/Visual -->
              <div class="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 bg-primary group-hover:bg-black transition-colors shadow-lg shadow-primary/10">
                <span class="material-icons text-white/40">apartment</span>
              </div>

              <!-- Main Details -->
              <div class="flex-1 space-y-3">
                <div class="flex flex-wrap items-center gap-3">
                  <h3 class="text-xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">Unit {{ booking.unit_number }}</h3>
                  <span class="w-1.5 h-1.5 rounded-full bg-accent/30"></span>
                  <span class="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{{ booking.tower_name }}</span>
                </div>
                
                <div class="flex flex-wrap gap-6 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  <div class="flex items-center gap-2">
                    <span class="material-icons text-xs text-accent">calendar_today</span>
                    Move-in: {{ booking.start_date | date:'MMM d, y' }}
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="material-icons text-xs text-accent">payments</span>
                    \${{ booking.monthly_rent | number }} Monthly
                  </div>
                </div>

                @if (booking.admin_notes) {
                  <div class="bg-gray-50 p-3 rounded-xl border-l-4 border-accent text-[11px] italic text-gray-600 font-light">
                    "{{ booking.admin_notes }}"
                  </div>
                }
              </div>

              <!-- Status & Actions -->
              <div class="flex flex-col items-center md:items-end gap-3 min-w-[140px]">
                <span class="px-6 py-2.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-sm border border-gray-100 whitespace-nowrap"
                      [class]="booking.status === 'approved' ? 'bg-emerald-50 text-emerald-800' : (booking.status === 'pending' ? 'bg-amber-50 text-amber-800' : 'bg-gray-50 text-gray-500')">
                  {{ booking.status }}
                </span>
                
                @if (booking.status === 'pending') {
                  <button (click)="cancel(booking)"
                          class="text-[10px] font-bold text-rose-500 uppercase tracking-widest hover:text-rose-700 hover:underline transition-colors flex items-center gap-2">
                    <span class="material-icons text-xs">close</span>
                    Retract Request
                  </button>
                }
              </div>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class UserBookingsComponent implements OnInit {
  bookings = signal<Booking[]>([]);
  loading = signal(true);

  constructor(private bookingService: BookingService) { }

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.loading.set(true);
    this.bookingService.getAll().subscribe(b => {
      this.bookings.set(b);
      this.loading.set(false);
    });
  }

  cancel(booking: Booking) {
    if (!confirm('Cancel this booking?')) return;
    this.bookingService.cancel(booking.id).subscribe(() => this.loadBookings());
  }
}
