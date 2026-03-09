import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="min-h-screen flex flex-col py-10 px-6 border-r border-white/5 relative overflow-hidden" style="background:var(--primary)">
      <!-- Background Accents -->
      <div class="absolute top-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
      
      <!-- Logo Section -->
      <a routerLink="/home" class="flex items-center gap-4 px-2 mb-12 group transition-all">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform" 
             style="background: linear-gradient(135deg, var(--accent) 0%, #a88750 100%)">
          <span class="material-icons text-white text-xl">admin_panel_settings</span>
        </div>
        <div class="flex flex-col">
          <span class="text-white font-bold text-lg tracking-tight" style="font-family:'Playfair Display',serif">HQ Control</span>
          <span class="text-[9px] font-bold text-accent uppercase tracking-[0.3em] opacity-80">ResidenceHub</span>
        </div>
      </a>

      <!-- Navigation Matrix -->
      <nav class="flex-1 space-y-2 relative z-10">
        @for (link of links; track link.path) {
          <a [routerLink]="link.path" [routerLinkActiveOptions]="{exact: link.path === '/admin'}" routerLinkActive="active-sidebar" 
             class="flex items-center gap-4 px-4 py-4 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 group hover:bg-white/5 text-white/50 hover:text-white">
            <span class="material-icons text-xl group-hover:text-accent transition-colors opacity-60 group-hover:opacity-100">{{ link.icon }}</span>
            <span class="opacity-80 group-hover:opacity-100">{{ link.label }}</span>
          </a>
        }
      </nav>

      <!-- Executive Profile / Terminal -->
      <div class="mt-10 pt-10 border-t border-white/5 relative z-10">
        <div class="bg-white/5 p-5 rounded-3xl border border-white/5 mb-6 group hover:border-accent/20 transition-all">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-primary text-sm font-bold shadow-lg"
                 style="background: var(--accent)">
              {{ auth.currentUser()?.first_name?.[0] }}{{ auth.currentUser()?.last_name?.[0] }}
            </div>
            <div class="min-w-0">
              <div class="text-white text-xs font-bold truncate tracking-wide">{{ auth.currentUser()?.first_name }}</div>
              <div class="text-accent text-[8px] font-bold uppercase tracking-[0.2em] mt-0.5">Administrator</div>
            </div>
          </div>
        </div>
        
        <button (click)="auth.logout()" 
                class="flex items-center justify-center gap-3 w-full py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-2xl transition-all">
          <span class="material-icons text-lg">logout</span>
          Sign Out Terminal
        </button>
      </div>
    </aside>

    <style>
      .active-sidebar {
        background-color: rgba(255, 255, 255, 0.08) !important;
        color: white !important;
        box-shadow: inset 4px 0 0 0 var(--accent);
      }
      .active-sidebar span {
        color: var(--accent) !important;
        opacity: 1 !important;
      }
    </style>
  `
})
export class AdminSidebarComponent {
  links = [
    { path: '/admin', icon: 'dashboard', label: 'Dashboard' },
    { path: '/admin/towers', icon: 'domain', label: 'Towers' },
    { path: '/admin/units', icon: 'apartment', label: 'Units' },
    { path: '/admin/amenities', icon: 'spa', label: 'Amenities' },
    { path: '/admin/bookings', icon: 'event_note', label: 'Bookings' },
    { path: '/admin/tenants', icon: 'people', label: 'Tenants' },
    { path: '/admin/payments', icon: 'payments', label: 'Payments' }
  ];

  constructor(public auth: AuthService) { }
}
