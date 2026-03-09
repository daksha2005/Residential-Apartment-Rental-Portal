import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Tower, Unit, Amenity, Booking, Lease, Payment, DashboardStats, UnitFilter } from '../models';

@Injectable({ providedIn: 'root' })
export class TowerService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll(): Observable<Tower[]> {
    return this.http.get<Tower[]>(`${this.api}/towers/`);
  }

  getById(id: string): Observable<Tower> {
    return this.http.get<Tower>(`${this.api}/towers/${id}`);
  }

  create(data: Partial<Tower>): Observable<Tower> {
    return this.http.post<Tower>(`${this.api}/towers/`, data);
  }

  update(id: string, data: Partial<Tower>): Observable<Tower> {
    return this.http.put<Tower>(`${this.api}/towers/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.api}/towers/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class UnitService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll(filters?: UnitFilter): Observable<Unit[]> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') {
          params = params.set(k, String(v));
        }
      });
    }
    return this.http.get<Unit[]>(`${this.api}/units/`, { params });
  }

  getById(id: string): Observable<Unit> {
    return this.http.get<Unit>(`${this.api}/units/${id}`);
  }

  create(data: Partial<Unit>): Observable<Unit> {
    return this.http.post<Unit>(`${this.api}/units/`, data);
  }

  update(id: string, data: Partial<Unit>): Observable<Unit> {
    return this.http.put<Unit>(`${this.api}/units/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.api}/units/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll(status?: string): Observable<Booking[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get<Booking[]>(`${this.api}/bookings/`, { params });
  }

  getById(id: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.api}/bookings/${id}`);
  }

  create(data: Partial<Booking>): Observable<Booking> {
    return this.http.post<Booking>(`${this.api}/bookings/`, data);
  }

  cancel(id: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.api}/bookings/${id}/cancel`, {});
  }

  approve(id: string, notes?: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.api}/admin/bookings/${id}/approve`, { admin_notes: notes });
  }

  decline(id: string, notes?: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.api}/admin/bookings/${id}/decline`, { admin_notes: notes });
  }
}

@Injectable({ providedIn: 'root' })
export class AmenityService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll(tower_id?: string): Observable<Amenity[]> {
    let params = new HttpParams();
    if (tower_id) params = params.set('tower_id', tower_id);
    return this.http.get<Amenity[]>(`${this.api}/amenities/`, { params });
  }

  create(data: Partial<Amenity>): Observable<Amenity> {
    return this.http.post<Amenity>(`${this.api}/amenities/`, data);
  }

  update(id: string, data: Partial<Amenity>): Observable<Amenity> {
    return this.http.put<Amenity>(`${this.api}/amenities/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.api}/amenities/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getDashboard(): Observable<{ stats: DashboardStats; recent_bookings: Booking[] }> {
    return this.http.get<any>(`${this.api}/admin/dashboard`);
  }

  getTenants(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/admin/tenants`);
  }

  updateTenant(id: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/admin/tenants/${id}`, data);
  }

  getPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.api}/admin/payments`);
  }

  getLeases(): Observable<Lease[]> {
    return this.http.get<Lease[]>(`${this.api}/admin/leases`);
  }
}
