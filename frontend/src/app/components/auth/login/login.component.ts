import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden" style="background:var(--primary)">
      <!-- Animated background elements -->
      <div class="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full opacity-20 blur-[120px]" style="background:var(--accent)"></div>
      <div class="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full opacity-10 blur-[120px]" style="background:white"></div>
      
      <div class="w-full max-w-md relative z-10 fade-in-up">
        <!-- Logo/Back to home -->
        <a routerLink="/home" class="flex items-center gap-3 justify-center mb-10 group">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300"
               style="background: linear-gradient(135deg, var(--accent) 0%, #a88750 100%)">
            <span class="material-icons text-white text-2xl">home</span>
          </div>
          <span class="font-bold text-2xl text-white tracking-tight" style="font-family:'Playfair Display',serif">ResidenceHub</span>
        </a>

        <div class="card p-10 shadow-2xl border-white/10 bg-white/5 backdrop-blur-2xl">
          <div class="text-center mb-10">
            <h1 class="text-3xl font-bold text-white mb-2" style="font-family:'Playfair Display',serif">Welcome Back</h1>
            <p class="text-gray-400 text-sm">Access your premium residence dashboard</p>
          </div>

          @if (error()) {
            <div class="bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl p-4 mb-8 text-sm flex items-center gap-3">
              <span class="material-icons text-lg">error_outline</span>
              {{ error() }}
            </div>
          }

          <!-- Demo credentials hint -->
          <div class="bg-accent/10 rounded-2xl p-5 mb-8 text-[11px] text-accent/80 border border-accent/20 leading-relaxed shadow-inner">
            <div class="font-bold mb-2 uppercase tracking-widest flex items-center gap-2">
              <span class="material-icons text-xs">info</span>
              Quick Access
            </div>
            <div class="flex justify-between items-center mb-1">
              <span>Admin: <span class="text-white font-mono">admin@rentalportal.com</span></span>
              <span class="bg-white/5 px-2 py-0.5 rounded text-white font-mono">Admin@123</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Resident: <span class="text-white font-mono">john.doe@email.com</span></span>
              <span class="bg-white/5 px-2 py-0.5 rounded text-white font-mono">User@123</span>
            </div>
          </div>

          <form (ngSubmit)="onSubmit()" class="space-y-6">
            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Email Address</label>
              <input type="email" [(ngModel)]="email" name="email" 
                     class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
                     placeholder="name@example.com" required />
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Password</label>
              <div class="relative">
                <input [type]="showPass() ? 'text' : 'password'" [(ngModel)]="password" name="password"
                       class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
                       placeholder="••••••••" required />
                <button type="button" (click)="showPass.set(!showPass())"
                        class="absolute right-4 top-4 text-gray-500 hover:text-white transition-colors">
                  <span class="material-icons text-xl">{{ showPass() ? 'visibility_off' : 'visibility' }}</span>
                </button>
              </div>
            </div>

            <div class="flex items-center justify-between text-xs py-1">
              <label class="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-white transition-colors">
                <input type="checkbox" class="w-4 h-4 rounded border-white/10 bg-white/5 text-accent focus:ring-offset-0 focus:ring-accent">
                Remember me
              </label>
              <a href="#" class="text-accent hover:underline font-bold">Forgot Password?</a>
            </div>

            <button type="submit" class="w-full py-5 bg-accent hover:bg-[#b8995e] text-[#0f1c2e] font-bold rounded-2xl shadow-xl hover:shadow-accent/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50" [disabled]="loading()">
              @if (loading()) {
                <span class="animate-spin material-icons text-xl">autorenew</span>
                Authenticating...
              } @else {
                <span class="material-icons text-xl">login</span>
                Sign In to Portal
              }
            </button>
          </form>
        </div>

        <p class="text-center text-sm text-gray-400 mt-10">
          New to the community?
          <a routerLink="/register" class="text-white font-bold hover:text-accent transition-colors underline underline-offset-4 decoration-accent/30">Request Membership</a>
        </p>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = signal('');
  loading = signal(false);
  showPass = signal(false);

  constructor(private auth: AuthService, private router: Router) { }

  onSubmit() {
    if (!this.email || !this.password) return;
    this.loading.set(true);
    this.error.set('');

    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.router.navigate([res.user.role === 'admin' ? '/admin' : '/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.error || 'Login failed. Please try again.');
      }
    });
  }
}
