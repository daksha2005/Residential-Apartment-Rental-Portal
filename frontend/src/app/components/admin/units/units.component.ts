import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UnitService, TowerService } from '../../../services/api.service';
import { Unit, Tower } from '../../../models';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-units',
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
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Inventory Control</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Unit Directory</h1>
            </div>
            
            <div class="flex flex-wrap items-center gap-4">
              <!-- Filters -->
              <div class="flex p-1.5 bg-white rounded-2xl shadow-sm border border-gray-100 gap-2">
                <select [(ngModel)]="filterTower" (ngModelChange)="load()" 
                        class="bg-transparent text-[10px] font-bold uppercase tracking-widest px-4 py-2 focus:outline-none cursor-pointer text-gray-500">
                  <option value="">All Architecture</option>
                  @for (t of towers(); track t.id) {
                    <option [value]="t.id">{{ t.name }}</option>
                  }
                </select>
                <div class="w-px h-6 bg-gray-100 self-center"></div>
                <select [(ngModel)]="filterStatus" (ngModelChange)="load()" 
                        class="bg-transparent text-[10px] font-bold uppercase tracking-widest px-4 py-2 focus:outline-none cursor-pointer text-gray-500">
                  <option value="">All States</option>
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>

              <button (click)="openModal()" class="btn-primary py-4 px-8 rounded-2xl flex items-center gap-3 group shadow-xl hover:shadow-primary/20">
                <span class="material-icons text-sm transition-transform group-hover:rotate-90">add_business</span>
                <span class="text-[10px] font-bold uppercase tracking-widest">Add New Unit</span>
              </button>
            </div>
          </div>

          <!-- Inventory Table -->
          <div class="card p-0 border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.03)] overflow-hidden fade-in-up stagger-2">
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead>
                  <tr class="bg-gray-50/50">
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Asset Unit</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Architecture</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Configuration</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Capital/MO</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Status</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-50">
                  @for (unit of units(); track unit.id; let i = $index) {
                    <tr class="hover:bg-gray-50/40 transition-colors group">
                      <td class="px-8 py-6">
                        <div class="flex items-center gap-4">
                          <div class="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center text-xs font-bold shadow-lg shadow-primary/10">
                            {{ unit.unit_number }}
                          </div>
                          <span class="text-xs font-bold text-primary font-sans">Level {{ unit.floor }}</span>
                        </div>
                      </td>
                      <td class="px-8 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ unit.tower_name }}</td>
                      <td class="px-8 py-6">
                        <div class="flex items-center gap-3 text-xs text-gray-600 font-medium">
                          <span>{{ unit.bedrooms }} BR</span>
                          <span class="text-gray-200">/</span>
                          <span>{{ unit.area_sqft }} SQFT</span>
                        </div>
                      </td>
                      <td class="px-8 py-6 text-sm font-bold text-primary italic" style="font-family:'Playfair Display',serif">\${{ unit.monthly_rent | number }}</td>
                      <td class="px-8 py-6">
                        <span class="px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest shadow-sm"
                              [class]="unit.status === 'available' ? 'bg-emerald-50 text-emerald-700' : (unit.status === 'occupied' ? 'bg-primary text-white' : 'bg-amber-50 text-amber-600')">
                          {{ unit.status }}
                        </span>
                      </td>
                      <td class="px-8 py-6 text-right">
                        <div class="flex justify-end gap-3">
                          <button (click)="openModal(unit)" class="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-50 text-gray-400 hover:text-primary hover:bg-white hover:shadow-md transition-all">
                            <span class="material-icons text-sm">edit</span>
                          </button>
                          <button (click)="deleteUnit(unit)" class="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-50 text-gray-400 hover:text-rose-500 hover:bg-white hover:shadow-md transition-all">
                            <span class="material-icons text-sm">delete_outline</span>
                          </button>
                        </div>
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

    <!-- Unit Registry Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-primary/20">
        <div class="card p-10 w-full max-w-2xl border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] fade-in-up">
          <div class="flex items-center justify-between mb-8">
            <h3 class="text-3xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">
              {{ editUnit ? 'Modify Asset' : 'Register Unit' }}
            </h3>
            <button (click)="showModal.set(false)" class="text-gray-400 hover:text-rose-500 transition-colors">
              <span class="material-icons">close</span>
            </button>
          </div>

          <form (ngSubmit)="saveUnit()" class="space-y-6">
            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Target Tower</label>
                <select [(ngModel)]="form.tower_id" name="tower_id" 
                        class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required>
                  <option value="">Select Portfolio</option>
                  @for (t of towers(); track t.id) {
                    <option [value]="t.id">{{ t.name }}</option>
                  }
                </select>
              </div>
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Unit Number</label>
                <input type="text" [(ngModel)]="form.unit_number" name="unit_number" 
                       class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
              </div>
            </div>

            <div class="grid grid-cols-4 gap-6">
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Level</label>
                <input type="number" [(ngModel)]="form.floor" name="floor" 
                       class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
              </div>
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Beds</label>
                <input type="number" [(ngModel)]="form.bedrooms" name="bedrooms" 
                       class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
              </div>
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Baths</label>
                <input type="number" [(ngModel)]="form.bathrooms" name="bathrooms" 
                       class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" step="0.5" required />
              </div>
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Status</label>
                <select [(ngModel)]="form.status" name="status" 
                        class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium">
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Area (SQFT)</label>
                <input type="number" [(ngModel)]="form.area_sqft" name="area_sqft" 
                       class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
              </div>
              <div class="space-y-1.5">
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Monthly Yield ($)</label>
                <input type="number" [(ngModel)]="form.monthly_rent" name="monthly_rent" 
                       class="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:border-accent/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all font-medium" required />
              </div>
            </div>

            <div class="flex items-center gap-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <label class="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" [(ngModel)]="form.furnished" name="furnished" class="w-5 h-5 rounded-lg border-gray-200 text-accent focus:ring-offset-0 focus:ring-accent transition-all cursor-pointer" />
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-primary">Premium Furnishing</span>
              </label>
            </div>

            <button type="submit" 
                    class="w-full bg-primary text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all" 
                    [disabled]="saving()">
              @if (saving()) {
                <div class="flex items-center justify-center gap-3">
                  <div class="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Updating Registry...
                </div>
              } @else {
                Commit Configuration
              }
            </button>
          </form>
        </div>
      </div>
    }
  `
})
export class AdminUnitsComponent implements OnInit {
  units = signal<Unit[]>([]);
  towers = signal<Tower[]>([]);
  showModal = signal(false);
  saving = signal(false);
  editUnit: Unit | null = null;
  form: any = { status: 'available', furnished: false };
  filterTower = '';
  filterStatus = '';

  constructor(private unitService: UnitService, private towerService: TowerService) { }

  ngOnInit() {
    this.towerService.getAll().subscribe(t => this.towers.set(t));
    this.load();
  }

  load() {
    const f: any = {};
    if (this.filterTower) f.tower_id = this.filterTower;
    if (this.filterStatus) f.status = this.filterStatus;
    this.unitService.getAll(f).subscribe(u => this.units.set(u));
  }

  openModal(unit?: Unit) {
    this.editUnit = unit || null;
    this.form = unit ? { ...unit } : { status: 'available', furnished: false };
    this.showModal.set(true);
  }

  saveUnit() {
    this.saving.set(true);
    const obs = this.editUnit
      ? this.unitService.update(this.editUnit.id, this.form)
      : this.unitService.create(this.form);

    obs.subscribe({
      next: () => { this.saving.set(false); this.showModal.set(false); this.load(); },
      error: () => { this.saving.set(false); alert('Save failed'); }
    });
  }

  deleteUnit(unit: Unit) {
    if (!confirm(`Delete unit "${unit.unit_number}"?`)) return;
    this.unitService.delete(unit.id).subscribe(() => this.load());
  }
}
