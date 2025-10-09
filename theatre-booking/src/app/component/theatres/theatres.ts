
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TheatreService } from '../../services/theatre';

@Component({
  selector: 'app-theatres',
  templateUrl: './theatres.html',
  imports: [CommonModule, FormsModule, RouterModule],
})
export class TheatresComponent implements OnInit {
  theatres: any[] = [];
  isAdmin: boolean = false;

  constructor(
    private theatreService: TheatreService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.isAdmin = this.authService.isAdmin();
    this.loadTheatres();
  }

  loadTheatres() {
    this.theatreService.getTheatres().subscribe({
      next: (res: any) => {
        this.theatres = Array.isArray(res) ? res : res.data;
      },
      error: (err) => console.error('❌ Error loading theatres:', err)
    });
  }

  addTheatre() {
    if (!this.isAdmin) return;

    const name = prompt('اسم المسرح:');
    const location = prompt('الموقع:');
    const totalSeatsStr = prompt('عدد المقاعد:');
    const total_seats = totalSeatsStr ? parseInt(totalSeatsStr, 10) : 0;

    if (!name || !location || !total_seats) {
      alert('يجب إدخال كل البيانات');
      return;
    }

    this.theatreService.addTheatre({ name, location, total_seats }).subscribe({
      next: () => {
        alert('✅ تم إضافة المسرح بنجاح');
        this.loadTheatres();
      },
      error: (err) => {
        console.error('❌ خطأ أثناء الإضافة:', err);
        alert('حدث خطأ أثناء إضافة المسرح: ' + (err.error?.message || err.message));
      },
    });
  }

  editTheatre(theatre: any) {
    if (!this.isAdmin) return;
    const name = prompt('اسم المسرح:', theatre.name);
    const location = prompt('الموقع:', theatre.location);
    const totalSeatsStr = prompt('عدد المقاعد:', theatre.total_seats?.toString());
    const total_seats = parseInt(totalSeatsStr || theatre.total_seats);

    if (!name || !location || isNaN(total_seats)) return;

    this.theatreService.updateTheatre(theatre.id, { name, location, total_seats })
      .subscribe(() => this.loadTheatres());
  }

  deleteTheatre(theatre: any) {
    if (!this.isAdmin) return;
    if (confirm('هل تريد حذف هذا المسرح؟')) {
      this.theatreService.deleteTheatre(theatre.id).subscribe(() => this.loadTheatres());
    }
  }

  viewShows(theatreId: number) {
    this.router.navigate(['/theatres', theatreId]);
  }
}
