import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BookingService } from '../../../services/api.service';
import { Booking } from '../../../models';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, AdminSidebarComponent],
  template: `
    <div class="admin-layout bg-gray-50/50">
      <app-admin-sidebar></app-admin-sidebar>

      <main class="overflow-auto scrollbar-hide">
        <div class="p-8 lg:p-12 max-w-[1600px] mx-auto">
          <!-- Header & Navigation Matrix -->
          <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
            <div>
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Registry Management</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Application Queue</h1>
            </div>
            
            <div class="flex p-1.5 bg-white rounded-2xl shadow-sm border border-gray-100 gap-1">
              @for (s of statusOptions; track s.value) {
                <button (click)="filterStatus.set(s.value); loadBookings()"
                        class="px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300"
                        [class.text-white]="filterStatus() === s.value"
                        [class.bg-primary]="filterStatus() === s.value"
                        [class.shadow-lg]="filterStatus() === s.value"
                        [class.text-gray-400]="filterStatus() !== s.value"
                        [class.hover:text-primary]="filterStatus() !== s.value">
                  {{ s.label }}
                </button>
              }
            </div>
          </div>

          @if (loading()) {
            <div class="flex flex-col items-center justify-center py-32 space-y-4">
              <div class="w-10 h-10 border-2 border-gray-100 border-t-accent rounded-full animate-spin"></div>
              <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Accessing Records...</div>
            </div>
          } @else if (bookings().length === 0) {
            <div class="card p-24 text-center border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.03)] bg-white/80 backdrop-blur-sm">
              <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="material-icons text-4xl text-gray-200">history_edu</span>
              </div>
              <h3 class="text-2xl font-bold text-primary mb-2" style="font-family:'Playfair Display',serif">Archive Empty</h3>
              <p class="text-gray-400 text-sm font-light uppercase tracking-widest">No matching applications found in this sector.</p>
            </div>
          } @else {
            <div class="space-y-6">
              @for (booking of bookings(); track booking.id; let i = $index) {
                <div class="card p-8 group hover:border-accent/30 border-none shadow-[0_20px_50px_-15px_rgba(0,0,0,0.03)] transition-all fade-in-up" [class]="'stagger-' + (i % 4 + 1)">
                  <div class="flex flex-col lg:flex-row lg:items-center gap-10">
                    <!-- Applicant -->
                    <div class="flex items-center gap-6 min-w-[280px]">
                      <div class="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center text-xl font-bold shadow-xl shadow-primary/10 group-hover:bg-black transition-colors">
                        {{ booking.user_name?.[0] }}
                      </div>
                      <div class="min-w-0">
                        <h3 class="text-xl font-bold text-primary italic truncate mb-1" style="font-family:'Playfair Display',serif">{{ booking.user_name }}</h3>
                        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ booking.user_email }}</p>
                      </div>
                    </div>

                    <!-- Metrics Grid -->
                    <div class="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-8 py-6 lg:py-0 lg:px-10 border-y lg:border-y-0 lg:border-x border-gray-50">
                      <div>
                        <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Asset ID</div>
                        <div class="text-xs font-bold text-primary">{{ booking.unit_number }} · {{ booking.tower_name }}</div>
                      </div>
                      <div>
                        <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Arrival</div>
                        <div class="text-xs font-bold text-primary uppercase">{{ booking.start_date | date:'MMM d, y' }}</div>
                      </div>
                      <div>
                        <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Yield</div>
                        <div class="text-xs font-bold text-emerald-600 italic">\${{ booking.monthly_rent | number }}</div>
                      </div>
                      <div>
                        <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Status</div>
                        <span class="px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest shadow-sm"
                              [class]="booking.status === 'pending' ? 'bg-amber-50 text-amber-700' : (booking.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')">
                          {{ booking.status }}
                        </span>
                      </div>
                    </div>

                    <!-- Decision Control -->
                    @if (booking.status === 'pending') {
                      <div class="flex flex-row lg:flex-col gap-3 min-w-[180px]">
                        <button (click)="openAction(booking, 'approve')"
                                class="flex-1 lg:w-full bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest py-3.5 rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2">
                          <span class="material-icons text-sm">verified</span>
                          Approve
                        </button>
                        <button (click)="openAction(booking, 'decline')"
                                class="flex-1 lg:w-full bg-white text-rose-500 border border-rose-100 text-[10px] font-bold uppercase tracking-widest py-3.5 rounded-xl hover:bg-rose-50 transition-all flex items-center justify-center gap-2">
                          <span class="material-icons text-sm">block</span>
                          Decline
                        </button>
                      </div>
                    } @else if (booking.admin_notes) {
                      <div class="min-w-[180px] text-right">
                        <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Decision Note</div>
                        <p class="text-[10px] italic text-gray-500 font-light truncate max-w-[180px]">"{{ booking.admin_notes }}"</p>
                      </div>
                    }
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </main>
    </div>

    <!-- Executive Decision Modal -->
    @if (actionModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-primary/20">
        <div class="card p-10 w-full max-w-lg border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] fade-in-up">
          <div class="text-center mb-8">
            <div class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                 [class]="actionModal()!.action === 'approve' ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'">
              <span class="material-icons text-3xl">{{ actionModal()!.action === 'approve' ? 'verified' : 'block' }}</span>
            </div>
            <h3 class="text-3xl font-bold text-primary italic mb-2" style="font-family:'Playfair Display',serif">Review Application</h3>
            <p class="text-xs text-gray-400 font-bold uppercase tracking-widest">
              {{ actionModal()!.action === 'approve' ? 'Authorizing residency and creating lease agreement' : 'Decline application registry' }}
            </p>
          </div>
          
          <div class="space-y-2 mb-10">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Executive Notes (Transmitted to Tenant)</label>
            <textarea [(ngModel)]="adminNotes" rows="4" 
                      class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium resize-none"
                      placeholder="Add official commentary for this decision..."></textarea>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <button (click)="actionModal.set(null)" 
                    class="flex-1 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Abort Decision</button>
            <button (click)="confirmAction()"
                    [class]="actionModal()!.action === 'approve' ? 'bg-primary text-white shadow-primary/20' : 'bg-rose-500 text-white shadow-rose-500/20'"
                    class="flex-[2] py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl transition-all hover:scale-[1.02]"
                    [disabled]="actionLoading()">
              @if (actionLoading()) {
                <div class="flex items-center justify-center gap-3">
                  <div class="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </div>
              } @else {
                Seal Decision: {{ actionModal()!.action }}
              }
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminBookingsComponent implements OnInit {
  bookings = signal<Booking[]>([]);
  loading = signal(true);
  filterStatus = signal('');
  actionModal = signal<{ booking: Booking; action: 'approve' | 'decline' } | null>(null);
  adminNotes = '';
  actionLoading = signal(false);

  statusOptions = [
    { value: '', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'declined', label: 'Declined' }
  ];

  constructor(private bookingService: BookingService) { }

  ngOnInit() { this.loadBookings(); }

  loadBookings() {
    this.loading.set(true);
    this.bookingService.getAll(this.filterStatus() || undefined).subscribe(b => {
      this.bookings.set(b);
      this.loading.set(false);
    });
  }

  openAction(booking: Booking, action: 'approve' | 'decline') {
    this.adminNotes = '';
    this.actionModal.set({ booking, action });
  }

  confirmAction() {
    const modal = this.actionModal()!;
    this.actionLoading.set(true);
    const obs = modal.action === 'approve'
      ? this.bookingService.approve(modal.booking.id, this.adminNotes)
      : this.bookingService.decline(modal.booking.id, this.adminNotes);

    obs.subscribe({
      next: () => {
        this.actionLoading.set(false);
        this.actionModal.set(null);
        this.loadBookings();
      },
      error: () => {
        this.actionLoading.set(false);
        alert('Action failed. Please try again.');
      }
    });
  }
}
