
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { BookingService } from '../../services/booking';

interface Seat {
  id: number;
  seat_number: string;
  status: 'available' | 'booked';
  selected?: boolean;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
})
export class BookingComponent implements OnInit {
  showId!: number;
  seats: Seat[] = [];
  selectedSeats: Seat[] = [];
  isAdmin: boolean = false;
  pricePerSeat: number = 120;

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.showId = +this.route.snapshot.paramMap.get('id')!;
    this.isAdmin = this.authService.isAdmin();
    this.loadSeats();
  }

  loadSeats(): void {
    this.bookingService.getSeatsByShow(this.showId).subscribe({
      next: (seats: Seat[]) => this.seats = seats.map(s => ({ ...s, selected: false })),
      error: (err) => {
        console.error('Load Seats Error:', err);
        alert('حدث خطأ أثناء تحميل المقاعد');
      }
    });
  }

  toggleSeat(seat: Seat): void {
    if (seat.status === 'booked' && !this.isAdmin) return;

    seat.selected = !seat.selected;

    if (!this.isAdmin) {
      this.selectedSeats = this.seats.filter(s => s.selected);
    } else {
      // الأدمن يغير حالة المقعد مباشرة
      const newStatus = seat.status === 'booked' ? 'available' : 'booked';
      this.bookingService.updateSeat(seat.id, { status: newStatus }).subscribe({
        next: () => seat.status = newStatus,
        error: (err) => console.error('Seat update error:', err)
      });
    }
  }

  submitBooking(): void {
    if (this.selectedSeats.length === 0) {
      alert('اختر على الأقل مقعد واحد للحجز');
      return;
    }

    const seatIds = this.selectedSeats.map(s => s.id);
    this.bookingService.bookSeats(this.showId, seatIds).subscribe({
      next: () => {
        alert('تم الحجز بنجاح!');
        this.router.navigate(['/extras', this.showId]);
      },
      error: (err) => {
        console.error('Booking Error:', err);
        alert('حدث خطأ أثناء الحجز: ' + (err.error?.message || err.message));
      }
    });
  }

  addSeat(): void {
    if (!this.isAdmin) return;
    const seatNumber = prompt('رقم المقعد الجديد:');
    if (!seatNumber) return;

    this.bookingService.addSeat({ seat_number: seatNumber, show_id: this.showId, status: 'available' })
      .subscribe({
        next: () => this.loadSeats(),
        error: (err) => {
          console.error('Add Seat Error:', err);
          alert('حدث خطأ أثناء إضافة المقعد');
        }
      });
  }

  deleteSeat(seat: Seat): void {
    if (!this.isAdmin) return;
    if (!confirm('هل تريد حذف هذا المقعد؟')) return;

    this.bookingService.deleteSeat(seat.id).subscribe({
      next: () => this.loadSeats(),
      error: (err) => {
        console.error('Delete Seat Error:', err);
        alert('حدث خطأ أثناء حذف المقعد');
      }
    });
  }
}
