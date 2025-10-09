
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ShowService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  getShows(): Observable<any> {
    return this.http.get(`${this.apiUrl}/shows`);
  }

  getShowsByTheatre(theatreId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/theatres/${theatreId}/shows`);
  }

  getSeats(showId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/shows/${showId}/seats`);
  }

addShow(data: any): Observable<any> {
  const token = localStorage.getItem('token');
  return this.http.post(`${this.apiUrl}/shows`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

  updateShow(id: number, data: any): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.put(`${this.apiUrl}/shows/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
  }

  deleteShow(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.delete(`${this.apiUrl}/shows/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  bookSeats(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings`, payload);
  }
}

