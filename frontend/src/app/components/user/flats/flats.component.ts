import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UnitService, TowerService } from '../../../services/api.service';
import { Unit, Tower, UnitFilter } from '../../../models';

@Component({
  selector: 'app-flats',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-container py-12">
      <!-- Header Section -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div class="fade-in-up">
          <div class="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">Available Residences</div>
          <h1 class="text-4xl md:text-5xl font-bold text-primary" style="font-family:'Playfair Display',serif">
            Luxury Listings
          </h1>
          <p class="text-gray-500 mt-4 max-w-lg">{{ units().length }} premium units available for your selection.</p>
        </div>
        
        <!-- Quick Stats / View Toggle -->
        <div class="flex items-center gap-4 fade-in-up stagger-1">
          <div class="px-4 py-2 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-2">
            <span class="material-icons text-emerald-500 text-sm">check_circle</span>
            <span class="text-xs font-bold text-gray-600 uppercase tracking-widest">Instant Booking Available</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-10">
        <!-- Re-designed Filter Sidebar -->
        <aside class="lg:w-80 flex-shrink-0 fade-in-up">
          <div class="card p-8 sticky top-28 border-none bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)]">
            <div class="flex items-center gap-3 mb-8">
              <span class="material-icons text-primary/30">tune</span>
              <h3 class="font-bold text-gray-900 uppercase tracking-widest text-xs">Refine Search</h3>
            </div>

            <div class="space-y-6">
              <div class="space-y-2">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Preferred Tower</label>
                <select [(ngModel)]="filters.tower_id" (ngModelChange)="applyFilters()" 
                        class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all font-medium">
                  <option value="">All Architectures</option>
                  @for (tower of towers(); track tower.id) {
                    <option [value]="tower.id">{{ tower.name }}</option>
                  }
                </select>
              </div>

              <div class="space-y-2">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Unit Status</label>
                <select [(ngModel)]="filters.status" (ngModelChange)="applyFilters()" 
                        class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all font-medium">
                  <option value="">Any Status</option>
                  <option value="available">Available Now</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Beds</label>
                  <select [(ngModel)]="filters.bedrooms" (ngModelChange)="applyFilters()" 
                          class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all font-medium">
                    <option value="">Any</option>
                    <option value="1">1 Bed</option>
                    <option value="2">2 Bed</option>
                    <option value="3">3 Bed</option>
                    <option value="4">4+</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Max Rent</label>
                  <input type="number" [(ngModel)]="filters.max_rent" (ngModelChange)="applyFilters()"
                         class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all font-medium" 
                         placeholder="Limit" />
                </div>
              </div>

              <div class="pt-4 border-t border-gray-50">
                <label class="flex items-center gap-3 cursor-pointer group">
                  <div class="relative flex items-center">
                    <input type="checkbox" [(ngModel)]="filters.furnished" (ngModelChange)="applyFilters()"
                           class="w-5 h-5 rounded-lg border-gray-200 text-accent focus:ring-offset-0 focus:ring-accent transition-all cursor-pointer" />
                  </div>
                  <span class="text-xs font-bold text-gray-500 uppercase tracking-wider group-hover:text-primary transition-colors">Fully Furnished</span>
                </label>
              </div>

              <button (click)="clearFilters()" class="w-full bg-gray-900 text-white text-[10px] uppercase tracking-[0.2em] font-bold py-4 rounded-2xl hover:bg-black transition-all mt-4">
                Clear Filters
              </button>
            </div>
          </div>
        </aside>

        <!-- Units Grid -->
        <div class="flex-1">
          @if (loading()) {
            <div class="grid md:grid-cols-2 xl:grid-cols-2 gap-8">
              @for (i of [1,2,3,4]; track i) {
                <div class="card p-0 animate-pulse overflow-hidden h-[450px]">
                  <div class="bg-gray-100 h-64"></div>
                  <div class="p-8 space-y-4">
                    <div class="h-6 bg-gray-100 rounded-xl w-3/4"></div>
                    <div class="h-4 bg-gray-100 rounded-lg w-1/2"></div>
                    <div class="h-12 bg-gray-100 rounded-2xl w-full mt-6"></div>
                  </div>
                </div>
              }
            </div>
          } @else if (units().length === 0) {
            <div class="text-center py-32 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
              <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="material-icons text-4xl text-gray-300">search_off</span>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2" style="font-family:'Playfair Display',serif">No residencies found</h3>
              <p class="text-gray-500 max-w-xs mx-auto">Try adjusting your filters or checking back tomorrow for new listings.</p>
              <button (click)="clearFilters()" class="mt-8 text-accent font-bold uppercase tracking-widest text-xs hover:underline">Reset Search</button>
            </div>
          } @else {
            <div class="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
              @for (unit of units(); track unit.id; let i = $index) {
                <div class="card p-0 group overflow-hidden fade-in-up" [class]="'stagger-' + (i % 3 + 1)">
                  <!-- Unit Visual -->
                  <div class="relative h-64 overflow-hidden flex items-center justify-center bg-primary">
                    <!-- Gradient overlay for missing images -->
                    <div class="absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-1000"
                         [style.background]="getUnitGradient(unit)"></div>
                    
                    <span class="material-icons text-7xl text-white/20 relative z-10 transition-all duration-500 group-hover:scale-125">apartment</span>
                    
                    <!-- Dynamic Badges -->
                    <div class="absolute top-6 right-6 z-20">
                      <span class="px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-xl backdrop-blur-md" 
                            [class]="unit.status === 'available' ? 'bg-emerald-500/90 text-white' : 'bg-amber-500/90 text-white'">
                        {{ unit.status }}
                      </span>
                    </div>
                    
                    @if (unit.furnished) {
                      <div class="absolute bottom-6 left-6 z-20">
                        <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-md text-white border border-white/10">
                          <span class="material-icons text-xs text-accent">weekend</span>
                          <span class="text-[9px] font-bold uppercase tracking-widest">Premium Furnished</span>
                        </div>
                      </div>
                    }
                  </div>

                  <!-- Details -->
                  <div class="p-8">
                    <div class="flex justify-between items-start mb-6">
                      <div>
                        <h3 class="text-2xl font-bold text-primary italic mb-1" style="font-family:'Playfair Display',serif">
                          Unit {{ unit.unit_number }}
                        </h3>
                        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ unit.tower_name }} · Floor {{ unit.floor }}</p>
                      </div>
                      <div class="text-right">
                        <div class="text-2xl font-bold" style="color:var(--primary)">\${{ unit.monthly_rent | number }}</div>
                        <div class="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1">Per Month</div>
                      </div>
                    </div>

                    <!-- Layout Pills -->
                    <div class="flex items-center gap-4 text-[11px] font-bold text-gray-500 py-5 border-y border-gray-50 mb-8">
                      <span class="flex items-center gap-2">
                        <span class="material-icons text-xs text-accent">king_bed</span>
                        {{ unit.bedrooms }} BR
                      </span>
                      <span class="flex items-center gap-1.5 opacity-30">|</span>
                      <span class="flex items-center gap-2">
                        <span class="material-icons text-xs text-accent">bathtub</span>
                        {{ unit.bathrooms }} BA
                      </span>
                      <span class="flex items-center gap-1.5 opacity-30">|</span>
                      <span class="flex items-center gap-2">
                        <span class="material-icons text-xs text-accent">square_foot</span>
                        {{ unit.area_sqft }} SQFT
                      </span>
                    </div>

                    <a [routerLink]="['/flats', unit.id]" 
                       class="btn-primary w-full py-4 rounded-xl flex items-center justify-center gap-3 group/btn">
                      Verify Availability
                      <span class="material-icons text-sm group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                    </a>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class FlatsComponent implements OnInit {
  units = signal<Unit[]>([]);
  towers = signal<Tower[]>([]);
  loading = signal(true);

  filters: UnitFilter = {};

  constructor(private unitService: UnitService, private towerService: TowerService) { }

  ngOnInit() {
    this.towerService.getAll().subscribe(t => this.towers.set(t));
    this.applyFilters();
  }

  applyFilters() {
    this.loading.set(true);
    const cleanFilters: any = {};
    Object.entries(this.filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && v !== false) {
        cleanFilters[k] = v;
      }
    });
    this.unitService.getAll(cleanFilters).subscribe(units => {
      this.units.set(units);
      this.loading.set(false);
    });
  }

  clearFilters() {
    this.filters = {};
    this.applyFilters();
  }

  getUnitGradient(unit: Unit): string {
    const gradients = [
      'linear-gradient(135deg, #0f1c2e, #1e3a5f)',
      'linear-gradient(135deg, #1a3a2a, #2d5a3d)',
      'linear-gradient(135deg, #1e1e3a, #2d2d5f)',
      'linear-gradient(135deg, #3a1a1a, #5f2d2d)'
    ];
    return gradients[unit.bedrooms % gradients.length];
  }
}
