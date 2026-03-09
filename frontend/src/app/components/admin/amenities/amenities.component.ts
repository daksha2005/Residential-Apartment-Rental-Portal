import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AmenityService, TowerService } from '../../../services/api.service';
import { Amenity } from '../../../models';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-amenities',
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
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Property Features</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Amenities Management</h1>
            </div>
            <button (click)="openModal()" class="btn-primary py-4 px-8 rounded-2xl flex items-center gap-3 group shadow-xl hover:shadow-primary/20">
              <span class="material-icons text-sm transition-transform group-hover:rotate-90">add</span>
              <span class="text-[10px] font-bold uppercase tracking-widest">Add Amenity</span>
            </button>
          </div>

          <!-- Amenities Matrix -->
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            @for (amenity of amenities(); track amenity.id; let i = $index) {
              <div class="card p-8 group overflow-hidden border-none shadow-[0_20px_50px_-15px_rgba(0,0,0,0.03)] bg-white fade-in-up" [class]="'stagger-' + (i % 4 + 1)">
                <!-- Amenity Header -->
                <div class="flex justify-between items-start mb-6">
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span class="material-icons text-accent text-lg">{{ amenity.icon || 'star' }}</span>
                    </div>
                    <div>
                      <h3 class="text-lg font-bold text-primary">{{ amenity.name }}</h3>
                      <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ getTowerName(amenity.tower_id) }}</p>
                    </div>
                  </div>
                  <div class="flex gap-2">
                    <button (click)="editAmenity(amenity)" class="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                      <span class="material-icons text-sm text-gray-600">edit</span>
                    </button>
                    <button (click)="deleteAmenity(amenity.id)" class="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 transition-colors">
                      <span class="material-icons text-sm text-rose-600">delete</span>
                    </button>
                  </div>
                </div>

                <!-- Amenity Description -->
                <div class="text-sm text-gray-600 leading-relaxed">
                  {{ amenity.description || 'Premium amenity for resident comfort and convenience.' }}
                </div>

                <!-- Status Badge -->
                <div class="mt-4 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full" [class]="amenity.is_active ? 'bg-emerald-500' : 'bg-gray-300'"></span>
                  <span class="text-[10px] font-bold uppercase tracking-widest" [class]="amenity.is_active ? 'text-emerald-700' : 'text-gray-500'">
                    {{ amenity.is_active ? 'Active' : 'Inactive' }}
                  </span>
                </div>
              </div>
            }
          </div>

          @if (amenities().length === 0) {
            <div class="text-center py-32 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
              <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span class="material-icons text-4xl text-gray-300">spa</span>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2" style="font-family:'Playfair Display',serif">No Amenities Found</h3>
              <p class="text-gray-500 max-w-xs mx-auto">Add amenities to enhance resident experience across all towers.</p>
              <button (click)="openModal()" class="mt-8 text-accent font-bold uppercase tracking-widest text-xs hover:underline">Add First Amenity</button>
            </div>
          }
        </div>
      </main>
    </div>

    <!-- Add/Edit Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-w-[500px]">
          <div class="flex items-center justify-between p-8 border-b border-gray-100">
            <h3 class="text-xl font-bold text-primary">{{ editingAmenity() ? 'Edit Amenity' : 'Add Amenity' }}</h3>
            <button (click)="closeModal()" class="text-gray-400 hover:text-gray-600">
              <span class="material-icons">close</span>
            </button>
          </div>
          
          <form (ngSubmit)="onSubmit()" class="p-8 space-y-6">
            <div class="space-y-2">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Amenity Name</label>
              <input type="text" [(ngModel)]="form.name" name="name" required
                     class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all" 
                     placeholder="e.g., Swimming Pool" />
            </div>

            <div class="space-y-2">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Icon</label>
              <select [(ngModel)]="form.icon" name="icon"
                      class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all">
                <option value="">Select Icon</option>
                <option value="pool">🏊 Pool</option>
                <option value="fitness_center">💪 Fitness</option>
                <option value="parking">🚗 Parking</option>
                <option value="deck">🌆 Deck</option>
                <option value="spa">🧖 Spa</option>
                <option value="concierge">🏨 Concierge</option>
                <option value="security">🔒 Security</option>
                <option value="elevator">🛗 Elevator</option>
                <option value="storage">📦 Storage</option>
              </select>
            </div>

            <div class="space-y-2">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Tower</label>
              <select [(ngModel)]="form.tower_id" name="tower_id"
                      class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all">
                <option value="">Select Tower</option>
                @for (tower of towers(); track tower.id) {
                  <option [value]="tower.id">{{ tower.name }}</option>
                }
              </select>
            </div>

            <div class="space-y-2">
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Description</label>
              <textarea [(ngModel)]="form.description" name="description" rows="4"
                        class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all resize-none" 
                        placeholder="Describe this amenity for residents..."></textarea>
            </div>

            <div class="flex items-center gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" [(ngModel)]="form.is_active" name="is_active"
                       class="w-5 h-5 rounded-lg border-gray-200 text-accent focus:ring-offset-0 focus:ring-accent transition-all cursor-pointer" />
                <span class="text-sm font-bold text-gray-700">Active</span>
              </label>
            </div>

            <div class="flex gap-4 pt-4">
              <button type="button" (click)="closeModal()" 
                      class="flex-1 bg-gray-100 text-gray-700 py-3.5 rounded-2xl font-medium hover:bg-gray-200 transition-colors">
                Cancel
              </button>
              <button type="submit" [disabled]="loading()"
                      class="flex-1 bg-primary text-white py-3.5 rounded-2xl font-medium hover:bg-black transition-colors disabled:opacity-50">
                @if (loading()) {
                  <div class="flex items-center justify-center gap-2">
                    <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    Saving...
                  </div>
                } @else {
                  {{ editingAmenity() ? 'Update' : 'Create' }} Amenity
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class AdminAmenitiesComponent implements OnInit {
  amenities = signal<Amenity[]>([]);
  towers = signal<any[]>([]);
  loading = signal(false);
  showModal = signal(false);
  editingAmenity = signal<Amenity | null>(null);

  form = {
    name: '',
    icon: '',
    description: '',
    tower_id: '',
    is_active: true
  };

  constructor(private amenityService: AmenityService, private towerService: TowerService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.towerService.getAll().subscribe(towers => {
      this.towers.set(towers);
      this.amenityService.getAll().subscribe(amenities => {
        // Now showing only essential amenities (pool, gym, parking) from database
        this.amenities.set(amenities);
      });
    });
  }

  getTowerName(towerId: string): string {
    const tower = this.towers().find(t => t.id === towerId);
    return tower ? tower.name : 'Global';
  }

  openModal() {
    this.showModal.set(true);
    this.editingAmenity.set(null);
    this.resetForm();
  }

  closeModal() {
    this.showModal.set(false);
    this.editingAmenity.set(null);
    this.resetForm();
  }

  editAmenity(amenity: Amenity) {
    this.editingAmenity.set(amenity);
    this.form = {
      name: amenity.name,
      icon: amenity.icon || '',
      description: amenity.description || '',
      tower_id: amenity.tower_id,
      is_active: amenity.is_active
    };
    this.showModal.set(true);
  }

  deleteAmenity(id: string) {
    if (confirm('Are you sure you want to delete this amenity?')) {
      this.amenityService.delete(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  resetForm() {
    this.form = {
      name: '',
      icon: '',
      description: '',
      tower_id: '',
      is_active: true
    };
  }

  onSubmit() {
    this.loading.set(true);
    const operation = this.editingAmenity() 
      ? this.amenityService.update(this.editingAmenity()!.id, this.form)
      : this.amenityService.create(this.form);

    operation.subscribe({
      next: () => {
        this.loading.set(false);
        this.closeModal();
        this.loadData();
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
}
