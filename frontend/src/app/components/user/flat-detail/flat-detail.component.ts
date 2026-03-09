import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { UnitService, BookingService, TowerService } from '../../../services/api.service';
import { Unit, Tower } from '../../../models';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-flat-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-container py-12 max-w-6xl">
      @if (loading()) {
        <div class="flex flex-col items-center justify-center py-32 space-y-4">
          <div class="w-12 h-12 border-4 border-gray-100 border-t-accent rounded-full animate-spin"></div>
          <div class="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Curating Experience...</div>
        </div>
      } @else if (unit()) {
        <!-- Navigation -->
        <nav class="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-10 fade-in-up">
          <a routerLink="/flats" class="hover:text-primary transition-colors flex items-center gap-2">
            <span class="material-icons text-sm">west</span>
            Back to Directory
          </a>
          <span class="opacity-20">/</span>
          <span class="text-primary tracking-normal font-sans italic">Unit {{ unit()!.unit_number }} detail</span>
        </nav>

        <div class="grid lg:grid-cols-12 gap-12">
          <!-- Left: Content Selection -->
          <div class="lg:col-span-8 space-y-10">
            
            <!-- Hero Showcase -->
            <div class="card p-0 border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden fade-in-up stagger-1">
              <div class="h-[400px] flex items-center justify-center relative bg-primary group overflow-hidden">
                @if (unit()!.image_url && !imageError()) {
                  <img [src]="unit()!.image_url" [alt]="'Residence ' + unit()!.unit_number" 
                       class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" 
                       (error)="onImageError()" />
                } @else {
                  <div class="absolute inset-0 opacity-50 group-hover:scale-105 transition-transform duration-[2000ms]"
                       [style.background]="'linear-gradient(135deg, #0f1c2e, #1e3a5f)'"></div>
                  <span class="material-icons text-[150px] text-white/10 relative z-10">apartment</span>
                }
                
                <div class="absolute top-8 right-8 z-20">
                  <span class="px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                    {{ unit()!.status }}
                  </span>
                </div>
              </div>

              <div class="p-10">
                <div class="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10 pb-10 border-b border-gray-50">
                  <div>
                    <h1 class="text-4xl md:text-5xl font-bold text-primary mb-3" style="font-family:'Playfair Display',serif">
                      Residence {{ unit()!.unit_number }}
                    </h1>
                    <div class="flex items-center gap-3">
                      <span class="w-2 h-2 rounded-full" style="background:var(--accent)"></span>
                      <p class="text-gray-500 font-medium">{{ unit()!.tower_name }} · Level {{ unit()!.floor }}</p>
                    </div>
                  </div>
                  <div class="bg-gray-50/80 p-6 rounded-3xl border border-gray-100 flex items-center gap-6">
                    <div class="text-right">
                      <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Monthly Lease</div>
                      <div class="text-3xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">\${{ unit()!.monthly_rent | number }}</div>
                    </div>
                    <span class="material-icons text-primary/10 text-4xl">payments</span>
                  </div>
                </div>

                <!-- Attributes -->
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                      <span class="material-icons text-accent">king_bed</span>
                    </div>
                    <div>
                      <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sleeping</div>
                      <div class="font-bold text-primary">{{ unit()!.bedrooms }} Bedrooms</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                      <span class="material-icons text-accent">bathtub</span>
                    </div>
                    <div>
                      <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bathing</div>
                      <div class="font-bold text-primary">{{ unit()!.bathrooms }} Bathrooms</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                      <span class="material-icons text-accent">square_foot</span>
                    </div>
                    <div>
                      <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Living Space</div>
                      <div class="font-bold text-primary">{{ unit()!.area_sqft }} SQFT</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                      <span class="material-icons text-accent">info</span>
                    </div>
                    <div>
                      <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Package</div>
                      <div class="font-bold text-primary">{{ unit()!.furnished ? 'Furnished' : 'Unfurnished' }}</div>
                    </div>
                  </div>
                </div>

                <div class="space-y-4">
                  <h3 class="text-lg font-bold text-primary uppercase tracking-widest text-xs">Aesthetic & Description</h3>
                  <p class="text-gray-600 leading-[1.8] text-sm font-light">
                    {{ unit()!.description || 'Experience a new paradigm of luxury living in this architectural masterpiece. This residence defines modern elegance with its expansive floor plan, floor-to-ceiling windows, and curated finishes. Designed for the discerning individual who appreciates both privacy and sophistication.' }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Tower Luxuries -->
            @if (tower()?.amenities?.length) {
              <div class="card p-10 fade-in-up stagger-2">
                <h3 class="font-bold text-primary uppercase tracking-[0.2em] text-[10px] mb-8">World-Class tower Amenities</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  @for (amenity of tower()!.amenities; track amenity.id) {
                    <div class="flex items-center gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-100/50 group hover:border-accent/30 transition-all">
                      <div class="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span class="material-icons text-accent text-lg">{{ amenity.icon || 'star' }}</span>
                      </div>
                      <span class="text-sm font-bold text-primary uppercase tracking-wider">{{ amenity.name }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>

          <!-- Right: Concierge Booking Sidebar -->
          <div class="lg:col-span-4">
            <div class="card p-10 sticky top-28 border-none shadow-[0_30px_60px_-15px_rgba(200,165,110,0.15)] bg-white fade-in-up stagger-3">
              <div class="text-center mb-8">
                <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Concierge Service</div>
                <h3 class="text-2xl font-bold text-primary" style="font-family:'Playfair Display',serif">Secure Residence</h3>
              </div>

              @if (bookingSuccess()) {
                <div class="bg-emerald-50 text-emerald-700 p-6 rounded-[2rem] border border-emerald-100 text-center space-y-3 mb-6">
                  <span class="material-icons text-4xl block">verified</span>
                  <div class="font-bold text-sm">Request Transmitted</div>
                  <p class="text-[10px] font-medium leading-relaxed opacity-80 uppercase tracking-widest">Our estate management team will review your profile shortly.</p>
                </div>
              }

              @if (bookingError()) {
                <div class="alert alert-error mb-6 text-center">
                  {{ bookingError() }}
                </div>
              }

              @if (!auth.isAuthenticated()) {
                <div class="text-center py-8 space-y-6">
                  <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                    <span class="material-icons text-gray-300 text-3xl">lock</span>
                  </div>
                  <p class="text-xs text-gray-500 font-medium leading-relaxed uppercase tracking-widest">Identity verification required to initiate booking</p>
                  <div class="space-y-2">
                    <a routerLink="/login" class="btn-primary w-full py-4 text-xs tracking-[0.2em] font-bold uppercase rounded-2xl">Sign In</a>
                    <a routerLink="/register" class="btn-outline w-full py-4 text-xs tracking-[0.2em] font-bold uppercase rounded-2xl border-gray-200">Apply for Access</a>
                  </div>
                </div>
              } @else if (unit()!.status !== 'available') {
                <div class="text-center py-8 space-y-4">
                  <div class="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
                    <span class="material-icons text-amber-500 text-3xl">hourglass_bottom</span>
                  </div>
                  <h4 class="font-bold text-amber-800 uppercase tracking-widest text-[10px]">Registry Unavailable</h4>
                  <p class="text-xs text-gray-500 leading-relaxed font-light">This unit has been successfully acquired by another resident.</p>
                </div>
              } @else {
                <form (ngSubmit)="submitBooking()" class="space-y-6">
                  <div class="space-y-1">
                    <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Move-in Date</label>
                    <input type="date" [(ngModel)]="bookingForm.start_date" name="start_date"
                           class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" [min]="today" required />
                  </div>
                  
                  <div class="space-y-1">
                    <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Lease duration (Notes)</label>
                    <textarea [(ngModel)]="bookingForm.message" name="message" rows="4"
                              class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium resize-none" 
                              placeholder="Any specific requests for our team?"></textarea>
                  </div>

                  <div class="pt-4 space-y-2 border-t border-gray-50">
                    <div class="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      <span>Base Rental</span>
                      <span class="text-primary">\${{ unit()!.monthly_rent | number }}</span>
                    </div>
                    <div class="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      <span>Security Vault</span>
                      <span class="text-primary">\${{ (unit()!.monthly_rent * 1.5) | number }}</span>
                    </div>
                  </div>

                  <button type="submit" class="w-full bg-primary text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-black transition-all shadow-xl hover:shadow-primary/20" [disabled]="bookingLoading()">
                    @if (bookingLoading()) {
                      <div class="flex items-center justify-center gap-3">
                        <div class="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        Validating...
                      </div>
                    } @else {
                      Apply for Residence
                    }
                  </button>
                </form>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class FlatDetailComponent implements OnInit {
  unit = signal<Unit | null>(null);
  tower = signal<Tower | null>(null);
  loading = signal(true);
  bookingLoading = signal(false);
  bookingSuccess = signal(false);
  bookingError = signal('');
  today = new Date().toISOString().split('T')[0];
  imageError = signal(false);

  bookingForm = { start_date: this.today, end_date: '', message: '' };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private unitService: UnitService,
    private towerService: TowerService,
    private bookingService: BookingService,
    public auth: AuthService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.unitService.getById(id).subscribe(unit => {
      this.unit.set(unit);
      this.loading.set(false);
      this.towerService.getById(unit.tower_id).subscribe(t => this.tower.set(t));
    });
  }

  submitBooking() {
    this.bookingLoading.set(true);
    this.bookingError.set('');
    const payload: any = {
      unit_id: this.unit()!.id,
      start_date: this.bookingForm.start_date,
      message: this.bookingForm.message
    };
    if (this.bookingForm.end_date) payload.end_date = this.bookingForm.end_date;

    this.bookingService.create(payload).subscribe({
      next: () => {
        this.bookingLoading.set(false);
        this.bookingSuccess.set(true);
      },
      error: (err) => {
        this.bookingLoading.set(false);
        this.bookingError.set(err.error?.error || 'Booking failed');
      }
    });
  }

  onImageError() {
    this.imageError.set(true);
    console.log('Image failed to load, showing fallback');
  }
}
