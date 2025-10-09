/*import { TestBed } from '@angular/core/testing';

import { Extra } from './extra';

describe('Extra', () => {
  let service: Extra;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Extra);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
*/
// extras.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ExtrasService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  addExtras(bookingId: number, extras: any[]) {
    return this.http.post(`${this.apiUrl}/booking-extras`, {
      booking_id: bookingId,
      extras: extras
    });
  }
}
