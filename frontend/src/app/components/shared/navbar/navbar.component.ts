import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">

          <!-- Logo -->
          <a routerLink="/home" class="flex items-center gap-3 group transition-all duration-300">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform" 
                 style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)">
              <span class="text-white text-lg font-bold">R</span>
            </div>
            <div class="flex flex-col">
              <span class="font-bold text-xl leading-none" style="font-family:'Playfair Display',serif; color:var(--primary)">
                ResidenceHub
              </span>
              <span class="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mt-1">Premium Living</span>
            </div>
          </a>

          <!-- Desktop Nav -->
          <div class="hidden md:flex items-center gap-2">
            <a routerLink="/home" routerLinkActive="active-nav" class="nav-link">Home</a>
            <a routerLink="/flats" routerLinkActive="active-nav" class="nav-link">Browse Flats</a>

            @if (auth.isAuthenticated()) {
              @if (auth.isAdmin()) {
                <a routerLink="/admin" routerLinkActive="active-nav" class="nav-link">Admin Portal</a>
              } @else {
                <a routerLink="/dashboard" routerLinkActive="active-nav" class="nav-link">Dashboard</a>
                <a routerLink="/bookings" routerLinkActive="active-nav" class="nav-link text-nowrap">My Bookings</a>
              }
            }
          </div>

          <!-- Auth Actions -->
          <div class="flex items-center gap-4">
            @if (auth.isAuthenticated()) {
              <div class="flex items-center gap-3 pl-4 border-l border-gray-100">
                <div class="flex flex-col items-end hidden sm:flex">
                  <span class="text-sm font-semibold text-gray-900 leading-none">
                    {{ auth.currentUser()?.first_name }}
                  </span>
                  <span class="text-[10px] text-gray-400 font-medium uppercase mt-1">{{ auth.currentUser()?.role }}</span>
                </div>
                <div class="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm border-2 border-white ring-1 ring-gray-100" 
                     style="background: linear-gradient(135deg, var(--accent) 0%, #a88750 100%)">
                  {{ auth.currentUser()?.first_name?.[0] }}{{ auth.currentUser()?.last_name?.[0] }}
                </div>
              </div>
              <button (click)="auth.logout()" class="btn-outline border-none bg-gray-50 hover:bg-gray-100 text-xs px-4 py-2 rounded-lg">
                Sign Out
              </button>
            } @else {
              <a routerLink="/login" class="text-sm font-semibold text-gray-600 hover:text-primary transition-all px-4">
                Sign In
              </a>
              <a routerLink="/register" class="btn-primary text-sm px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all">
                Get Started
              </a>
            }
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nav-link {
      @apply px-4 py-2 rounded-xl text-sm font-semibold text-gray-500 hover:text-primary hover:bg-gray-50/50 transition-all duration-300;
    }
    .active-nav {
      @apply text-primary bg-gray-50;
      box-shadow: inset 0 -2px 0 var(--accent);
    }
  `]
})
export class NavbarComponent {
  constructor(public auth: AuthService) { }
}
