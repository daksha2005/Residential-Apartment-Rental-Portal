import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden" style="background:var(--primary)">
      <!-- Background Accents -->
      <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full opacity-10 blur-[120px]" style="background:var(--accent)"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full opacity-5 blur-[120px]" style="background:white"></div>

      <div class="w-full max-w-lg relative z-10 fade-in-up">
        <!-- Logo -->
        <a routerLink="/home" class="flex items-center gap-3 justify-center mb-10 group">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300"
               style="background: linear-gradient(135deg, var(--accent) 0%, #a88750 100%)">
            <span class="material-icons text-white text-2xl">person_add</span>
          </div>
          <span class="font-bold text-2xl text-white tracking-tight" style="font-family:'Playfair Display',serif">ResidenceHub</span>
        </a>

        <div class="card p-10 shadow-2xl border-white/10 bg-white/5 backdrop-blur-2xl">
          <div class="text-center mb-10">
            <h1 class="text-3xl font-bold text-white mb-2" style="font-family:'Playfair Display',serif">Create Account</h1>
            <p class="text-gray-400 text-sm italic font-light">Join our exclusive residential community</p>
          </div>

          @if (error()) {
            <div class="bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl p-4 mb-8 text-sm flex items-center gap-3">
              <span class="material-icons text-lg">error_outline</span>
              {{ error() }}
            </div>
          }

          <form (ngSubmit)="onSubmit()" class="space-y-6">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">First Name</label>
                <input type="text" [(ngModel)]="form.first_name" name="first_name" 
                       class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium" 
                       placeholder="John" required />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Last Name</label>
                <input type="text" [(ngModel)]="form.last_name" name="last_name" 
                       class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium" 
                       placeholder="Doe" required />
              </div>
            </div>
            
            <div>
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Email Address</label>
              <input type="email" [(ngModel)]="form.email" name="email" 
                     class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium" 
                     placeholder="you@example.com" required />
            </div>

            <div>
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Phone Number</label>
              <input type="tel" [(ngModel)]="form.phone" name="phone" 
                     class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium" 
                     placeholder="+1-555-000-0000" />
            </div>

            <div>
              <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Secure Password</label>
              <input type="password" [(ngModel)]="form.password" name="password" 
                     class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium" 
                     placeholder="••••••••" required minlength="6" />
            </div>

            <button type="submit" class="w-full py-5 bg-accent hover:bg-[#b8995e] text-[#0f1c2e] font-bold rounded-2xl shadow-xl hover:shadow-accent/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50 mt-4" [disabled]="loading()">
              @if (loading()) {
                <span class="animate-spin material-icons text-xl">autorenew</span>
                Creating Membership...
              } @else {
                <span class="material-icons text-xl">how_to_reg</span>
                Submit Registration
              }
            </button>
          </form>
        </div>

        <p class="text-center text-sm text-gray-400 mt-10">
          Already a resident?
          <a routerLink="/login" class="text-white font-bold hover:text-accent transition-colors underline underline-offset-4 decoration-accent/30 ml-1">Sign In to Dashboard</a>
        </p>
      </div>
    </div>
  `
})
export class RegisterComponent {
  form = { first_name: '', last_name: '', email: '', phone: '', password: '' };
  error = signal('');
  loading = signal(false);

  constructor(private auth: AuthService, private router: Router) { }

  onSubmit() {
    this.loading.set(true);
    this.error.set('');
    this.auth.register(this.form).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.error || 'Registration failed');
      }
    });
  }
}
