import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TowerService, UnitService } from '../../../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-bg text-white relative lg:min-h-[85vh] flex items-center pt-20 pb-20 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-r from-[#0f1c2e] via-[#0f1c2e]/90 to-transparent z-10"></div>
        <img src="/assets/tower_a.png" class="w-full h-full object-cover opacity-40" alt="Luxury Building">
      </div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div class="max-w-3xl fade-in-up">
          <div class="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl mb-8 text-sm font-bold tracking-wide"
               style="background:rgba(200,169,110,0.15); color:var(--accent-light); border:1px solid rgba(200,169,110,0.2); backdrop-filter:blur(10px)">
            <span class="flex h-2 w-2 relative">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            {{ availableCount() }} UNITS READY FOR MOVE-IN
          </div>
          
          <h1 class="text-6xl md:text-8xl font-bold leading-[1.1] mb-8" style="font-family:'Playfair Display',serif">
            Elevate Your <br/>
            <span style="color:var(--accent)" class="italic">Living Standards</span>
          </h1>
          
          <p class="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl font-light">
            Discover a curated collection of luxury apartments designed for those who appreciate the finer things in life. Premium spaces in the heart of the city.
          </p>
          
          <div class="flex flex-wrap gap-5">
            <a routerLink="/flats" class="btn-accent text-lg px-10 py-5 rounded-2xl font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all">
              Explore Residences
            </a>
            <a routerLink="/register" class="btn text-lg px-10 py-5 rounded-2xl font-bold border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm transition-all">
              Join the Community
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Floating Stats -->
    <section class="relative z-30 -mt-10 mb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="card p-4 grid grid-cols-2 md:grid-cols-4 gap-4 shadow-2xl border-none">
          @for (stat of stats; track stat.label) {
            <div class="text-center py-6 px-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div class="text-4xl font-bold mb-2 p-1 bg-clip-text text-transparent bg-gradient-to-br from-[#0f1c2e] to-[#c8a96e]" style="font-family:'Playfair Display',serif">
                {{ stat.value }}
              </div>
              <div class="text-[10px] uppercase tracking-widest font-bold text-gray-400">{{ stat.label }}</div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="page-container py-20">
      <div class="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div class="max-w-xl">
          <h2 class="section-title text-4xl md:text-5xl leading-tight">Architecture of <span class="text-accent italic">Excellence</span></h2>
          <p class="section-subtitle mt-4 text-lg">Every detail crafted to provide an unparalleled living experience that blends comfort with high-end luxury.</p>
        </div>
        <a routerLink="/flats" class="text-primary font-bold flex items-center gap-2 group mb-2 underline-offset-8 decoration-accent hover:underline">
          View All Listings <span class="material-icons group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </a>
      </div>
      
      <div class="grid md:grid-cols-3 gap-10">
        @for (feature of features; track feature.title; let i = $index) {
          <div class="group relative card p-10 pt-16 flex flex-col h-full border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-visible" 
               [class]="'stagger-' + (i+1)">
            <div class="absolute -top-8 left-10 w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500"
                 style="background:linear-gradient(135deg,var(--primary),var(--primary-light))">
              <span class="material-icons text-4xl text-white">{{ feature.icon }}</span>
            </div>
            <h3 class="text-2xl font-bold mb-4 mt-2" style="font-family:'Playfair Display',serif">{{ feature.title }}</h3>
            <p class="text-gray-500 leading-relaxed text-sm">{{ feature.desc }}</p>
            <div class="mt-auto pt-8 flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest">
              Learn More <span class="w-10 h-[1px] bg-accent/30 group-hover:w-16 transition-all"></span>
            </div>
          </div>
        }
      </div>
    </section>

    <!-- Amenities Highlight -->
    <section class="py-32 relative overflow-hidden" style="background:var(--primary)">
      <div class="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div class="absolute inset-0 bg-gradient-to-l from-transparent to-primary"></div>
        <img src="/assets/tower_c.png" class="w-full h-full object-cover">
      </div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 class="text-5xl font-bold text-white mb-8" style="font-family:'Playfair Display',serif">Beyond <br/> <span class="text-accent italic">Expectations</span></h2>
            <p class="text-gray-400 mb-12 text-lg leading-relaxed max-w-md">Our towers feature world-class amenities designed for your wellness, productivity, and social life.</p>
            <div class="grid grid-cols-2 gap-4">
              @for (amenity of amenities; track amenity.name) {
                <div class="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <span class="material-icons text-2xl" style="color:var(--accent)">{{ amenity.icon }}</span>
                  <div class="text-white font-semibold text-sm">{{ amenity.name }}</div>
                </div>
              }
            </div>
          </div>
          <div class="relative">
             <div class="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
               <img src="/assets/tower_b.png" class="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" alt="Resort Amenities">
             </div>
             <div class="absolute -bottom-10 -left-10 card p-8 shadow-2xl max-w-[200px] border-none bg-accent text-white">
                <div class="text-3xl font-bold mb-1 italic" style="font-family:'Playfair Display',serif">98%</div>
                <div class="text-[10px] font-bold uppercase tracking-widest leading-normal">Tenant Satisfaction Rate</div>
             </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-32 relative">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <div class="w-20 h-1 bg-accent mx-auto mb-10"></div>
        <h2 class="text-5xl font-bold mb-8" style="font-family:'Playfair Display',serif">Start Your Legacy Today</h2>
        <p class="text-gray-500 text-lg mb-12 leading-relaxed">Schedule a private viewing of our available residencies and experience the height of luxury for yourself.</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a routerLink="/flats" class="btn-primary px-12 py-5 rounded-2xl text-lg font-bold shadow-2xl w-full sm:w-auto">
            View All Residencies
          </a>
          <a routerLink="/contact" class="px-12 py-5 rounded-2xl text-lg font-bold border-2 border-gray-100 text-primary hover:bg-gray-50 transition-all w-full sm:w-auto">
            Contact Concierge
          </a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-12 mb-20">
          <div class="col-span-2">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:var(--primary)">
                <span class="text-white text-lg font-bold">R</span>
              </div>
              <span class="font-bold text-2xl" style="font-family:'Playfair Display',serif; color:var(--primary)">ResidenceHub</span>
            </div>
            <p class="text-gray-500 max-w-sm leading-relaxed">Providing premium residential experiences since 2010. We blend modern architecture with unmatched service to create the perfect home.</p>
          </div>
          <div>
            <h4 class="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Navigation</h4>
            <ul class="space-y-4 text-sm text-gray-500 font-medium">
              <li><a routerLink="/home" class="hover:text-accent transition-colors">Home</a></li>
              <li><a routerLink="/flats" class="hover:text-accent transition-colors">Available Flats</a></li>
              <li><a routerLink="/register" class="hover:text-accent transition-colors">Become a Resident</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Resources</h4>
            <ul class="space-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#" class="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" class="hover:text-accent transition-colors">Support Center</a></li>
            </ul>
          </div>
        </div>
        <div class="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
          <p>© 2024 ResidenceHub — Residential Apartment Rental Portal</p>
          <div class="flex gap-8">
             <a href="#" class="hover:text-primary transition-colors">Instagram</a>
             <a href="#" class="hover:text-primary transition-colors">LinkedIn</a>
             <a href="#" class="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class HomeComponent implements OnInit {
  availableCount = signal(0);
  towerCount = signal(0);

  stats = [
    { value: '3', label: 'Premium Towers' },
    { value: '14+', label: 'Available Units' },
    { value: '500+', label: 'Happy Residents' },
    { value: '24/7', label: 'Support' }
  ];

  features = [
    { icon: 'search', title: 'Browse & Filter', desc: 'Find the perfect unit with our advanced search. Filter by tower, size, price, and amenities.' },
    { icon: 'calendar_today', title: 'Easy Booking', desc: 'Request a booking in minutes. Our admin team reviews and responds within 24 hours.' },
    { icon: 'verified', title: 'Transparent Process', desc: 'Track your booking status in real-time. Full transparency from application to move-in.' }
  ];

  amenities = [
    { icon: 'pool', name: 'Swimming Pool' },
    { icon: 'fitness_center', name: 'Fitness Center' },
    { icon: 'local_parking', name: 'Secure Parking' },
    { icon: 'deck', name: 'Rooftop Terrace' },
    { icon: 'wifi', name: 'High-Speed WiFi' },
    { icon: 'security', name: '24/7 Security' },
    { icon: 'elevator', name: 'Smart Elevators' },
    { icon: 'room_service', name: 'Concierge' }
  ];

  constructor(private unitService: UnitService, private towerService: TowerService) { }

  ngOnInit() {
    this.unitService.getAll({ status: 'available' }).subscribe(units => this.availableCount.set(units.length));
    this.towerService.getAll().subscribe(towers => this.towerCount.set(towers.length));
  }
}
