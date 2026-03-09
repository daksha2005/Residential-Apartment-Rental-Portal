import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TowerService, AmenityService } from '../../../services/api.service';
import { Tower, Amenity } from '../../../models';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-towers',
  standalone: true,
  imports: [CommonModule, FormsModule, AdminSidebarComponent],
  template: `
    <div class="admin-layout bg-gray-50/50">
      <app-admin-sidebar></app-admin-sidebar>
      <main class="overflow-auto scrollbar-hide">
        <div class="p-8 lg:p-12 max-w-[1600px] mx-auto">
          <!-- Header Matrix -->
          <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
            <div>
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Infrastructure Asset</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Tower Portfolios</h1>
            </div>
            <button (click)="openModal()" class="btn-primary py-4 px-8 rounded-2xl flex items-center gap-3 group shadow-xl hover:shadow-primary/20">
              <span class="material-icons text-sm transition-transform group-hover:rotate-90">add</span>
              <span class="text-[10px] font-bold uppercase tracking-widest">Register New Tower</span>
            </button>
          </div>

          <!-- Towers Matrix -->
          <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            @for (tower of towers(); track tower.id; let i = $index) {
              <div class="card p-0 group overflow-hidden border-none shadow-[0_20px_50px_-15px_rgba(0,0,0,0.03)] bg-white transition-all fade-in-up" [class]="'stagger-' + (i % 4 + 1)">
                <!-- Tower Visual -->
                <div class="h-48 flex items-center justify-center relative bg-primary group overflow-hidden">
                  <div class="absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-1000"
                       style="background: linear-gradient(135deg, #0f1c2e, #1e3a5f)"></div>
                  <span class="material-icons text-white/20 text-8xl relative z-10 transition-all duration-500 group-hover:scale-125">domain</span>
                  
                  <div class="absolute top-6 right-6 z-20">
                    <span class="px-4 py-2 rounded-xl bg-accent text-white text-[9px] font-bold uppercase tracking-widest shadow-xl shadow-accent/20">
                      {{ tower.unit_count }} Assets
                    </span>
                  </div>
                </div>

                <!-- Asset Details -->
                <div class="p-8">
                  <h3 class="text-2xl font-bold text-primary italic mb-1" style="font-family:'Playfair Display',serif">{{ tower.name }}</h3>
                  <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">{{ tower.address }}</p>
                  
                  <div class="grid grid-cols-2 gap-4 py-6 border-y border-gray-50 mb-6">
                    <div>
                      <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Levels</div>
                      <div class="text-xs font-bold text-primary">{{ tower.floors }} Floors</div>
                    </div>
                    <div>
                      <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Availability</div>
                      <div class="text-xs font-bold text-emerald-600 italic">{{ tower.available_units }} Open Units</div>
                    </div>
                  </div>

                  <!-- Amenities Pills -->
                  <div class="flex flex-wrap gap-2 mb-8">
                    @for (a of tower.amenities.slice(0,3); track a.id) {
                      <span class="text-[9px] px-3 py-1.5 rounded-lg bg-gray-50 text-gray-500 border border-gray-100 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <span class="material-icons text-xs text-accent">{{ a.icon || 'star' }}</span>
                        {{ a.name }}
                      </span>
                    }
                    @if (tower.amenities.length > 3) {
                      <span class="text-[9px] px-3 py-1.5 rounded-lg bg-gray-50 text-gray-300 font-bold uppercase tracking-wider">+{{ tower.amenities.length - 3 }}</span>
                    }
                  </div>

                  <div class="flex gap-4">
                    <button (click)="openModal(tower)" 
                            class="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest text-primary border border-gray-100 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                      <span class="material-icons text-sm opacity-60">edit</span>
                      Modify
                    </button>
                    <button (click)="deleteTower(tower)" 
                            class="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest text-rose-500 border border-rose-50 rounded-xl hover:bg-rose-50 transition-all flex items-center justify-center gap-2">
                      <span class="material-icons text-sm opacity-60">delete_sweep</span>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </main>
    </div>

    <!-- Tower Registry Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-primary/20">
        <div class="card p-10 w-full max-w-lg border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] fade-in-up">
          <div class="flex items-center justify-between mb-8">
            <h3 class="text-3xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">
              {{ editTower ? 'Modify Portfolio' : 'Register Asset' }}
            </h3>
            <button (click)="showModal.set(false)" class="text-gray-400 hover:text-rose-500 transition-colors">
              <span class="material-icons">close</span>
            </button>
          </div>

          <form (ngSubmit)="saveTower()" class="space-y-6">
            <div class="space-y-1.5">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Tower Nomenclature</label>
              <input type="text" [(ngModel)]="form.name" name="name" 
                     class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
            </div>
            <div class="space-y-1.5">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Primary Address</label>
              <input type="text" [(ngModel)]="form.address" name="address" 
                     class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
            </div>
            <div class="space-y-1.5">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Vertical Capacity (Floors)</label>
              <input type="number" [(ngModel)]="form.floors" name="floors" 
                     class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required min="1" />
            </div>
            <div class="space-y-1.5">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Strategic Description</label>
              <textarea [(ngModel)]="form.description" name="description" rows="4" 
                        class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium resize-none"></textarea>
            </div>

            <button type="submit" 
                    class="w-full bg-primary text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all" 
                    [disabled]="saving()">
              @if (saving()) {
                <div class="flex items-center justify-center gap-3">
                  <div class="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Syncing Matrix...
                </div>
              } @else {
                Seal Portfolio: {{ editTower ? 'Update' : 'Create' }}
              }
            </button>
          </form>
        </div>
      </div>
    }
  `
})
export class AdminTowersComponent implements OnInit {
  towers = signal<Tower[]>([]);
  showModal = signal(false);
  saving = signal(false);
  editTower: Tower | null = null;
  form: any = {};

  constructor(private towerService: TowerService) { }

  ngOnInit() { this.load(); }

  load() {
    this.towerService.getAll().subscribe(t => this.towers.set(t));
  }

  openModal(tower?: Tower) {
    this.editTower = tower || null;
    this.form = tower ? { ...tower } : {};
    this.showModal.set(true);
  }

  saveTower() {
    this.saving.set(true);
    const obs = this.editTower
      ? this.towerService.update(this.editTower.id, this.form)
      : this.towerService.create(this.form);

    obs.subscribe({
      next: () => { this.saving.set(false); this.showModal.set(false); this.load(); },
      error: () => { this.saving.set(false); alert('Save failed'); }
    });
  }

  deleteTower(tower: Tower) {
    if (!confirm(`Delete tower "${tower.name}"? This will remove all its units.`)) return;
    this.towerService.delete(tower.id).subscribe(() => this.load());
  }
}
