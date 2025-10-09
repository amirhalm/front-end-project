
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ExtrasService {
  private apiUrl = `${environment.apiUrl}/extras`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // جلب الإضافات (للـ logged-in users)
  getExtras(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // إضافة جديدة
  createExtra(extra: any): Observable<any> {
    return this.http.post(this.apiUrl, extra, { headers: this.getAuthHeaders() });
  }

  // تعديل
  updateExtra(id: number, extra: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, extra, { headers: this.getAuthHeaders() });
  }

  // حذف
  deleteExtra(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  // إضافة الإضافات للحجز
  addExtras(bookingId: number, extras: any[]): Observable<any> {
    return this.http.post(`${environment.apiUrl}/booking-extras`, {
      booking_id: bookingId,
      extras: extras
    }, { headers: this.getAuthHeaders() });
  }
}
