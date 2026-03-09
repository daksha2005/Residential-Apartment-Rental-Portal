import { Routes } from '@angular/router';
import { authGuard, adminGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./components/user/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'flats',
    loadComponent: () => import('./components/user/flats/flats.component').then(m => m.FlatsComponent)
  },
  {
    path: 'flats/:id',
    loadComponent: () => import('./components/user/flat-detail/flat-detail.component').then(m => m.FlatDetailComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./components/user/dashboard/dashboard.component').then(m => m.UserDashboardComponent)
  },
  {
    path: 'bookings',
    canActivate: [authGuard],
    loadComponent: () => import('./components/user/bookings/bookings.component').then(m => m.UserBookingsComponent)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'admin/towers',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/towers/towers.component').then(m => m.AdminTowersComponent)
  },
  {
    path: 'admin/units',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/units/units.component').then(m => m.AdminUnitsComponent)
  },
  {
    path: 'admin/amenities',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/amenities/amenities.component').then(m => m.AdminAmenitiesComponent)
  },
  {
    path: 'admin/bookings',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/bookings/admin-bookings.component').then(m => m.AdminBookingsComponent)
  },
  {
    path: 'admin/tenants',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/tenants/tenants.component').then(m => m.AdminTenantsComponent)
  },
  {
    path: 'admin/payments',
    canActivate: [adminGuard],
    loadComponent: () => import('./components/admin/payments/payments.component').then(m => m.AdminPaymentsComponent)
  },
  { path: '**', redirectTo: '/home' }
];
