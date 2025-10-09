

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private apiUrl = `${environment.apiUrl}/bookings`;
  private seatUrl = `${environment.apiUrl}/seats`;
  private showsUrl = `${environment.apiUrl}/shows`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // جلب المقاعد لعرض معين
  getSeatsByShow(showId: number): Observable<any> {
    return this.http.get(`${this.showsUrl}/${showId}/seats`, { headers: this.getAuthHeaders() });
  }

  // حجز مقاعد
  bookSeats(showId: number, seatIds: number[]): Observable<any> {
    return this.http.post(this.apiUrl, { show_id: showId, seats: seatIds }, {
      headers: this.getAuthHeaders(),
    });
  }

  // تعديل حالة أو بيانات مقعد (للأدمن)
  updateSeat(id: number, data: any): Observable<any> {
    return this.http.put(`${this.seatUrl}/${id}`, data, { headers: this.getAuthHeaders() });
  }

  // إضافة مقعد جديد (للأدمن)
  addSeat(data: any): Observable<any> {
    return this.http.post(this.seatUrl, data, { headers: this.getAuthHeaders() });
  }

  // حذف مقعد (للأدمن)
  deleteSeat(id: number): Observable<any> {
    return this.http.delete(`${this.seatUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}
