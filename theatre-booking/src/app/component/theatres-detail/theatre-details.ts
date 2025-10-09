
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TheatreService } from '../../services/theatre';
import { ShowService } from '../../services/show';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-theatre-details',
  templateUrl: './theatre-details.html',
  styleUrls: ['./theatre-detail.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
})
export class TheatreDetailsComponent implements OnInit {
  theatreId!: number;
  theatre: any;
  shows: any[] = [];
  isAdmin: boolean = false;
  message: string = '';

  constructor(
    private route: ActivatedRoute,
    private theatreService: TheatreService,
    private showService: ShowService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.theatreId = +this.route.snapshot.params['id'];
    this.loadTheatre();
  }

  loadTheatre() {
    this.theatreService.getTheatre(this.theatreId).subscribe({
      next: (res) => {
        this.theatre = res;
        console.log('Theatre loaded:', res);

        if (res.id) {
          this.showService.getShowsByTheatre(res.id).subscribe({
            next: (shows) => this.shows = shows.data || shows,
            error: (err) => console.error('Error loading shows:', err)
          });
        }
      },
      error: (err) => console.error('Error loading theatre:', err)
    });
  }

  saveChanges() {
    if (!this.theatre || !this.theatre.id) return;
    this.theatreService.updateTheatre(this.theatre.id, this.theatre).subscribe({
      next: (res) => this.message = 'تم حفظ التعديلات بنجاح ✅',
      error: (err) => this.message = 'حدث خطأ أثناء حفظ التعديلات ❌'
    });
  }

  addShow() {
    if (!this.isAdmin) return;
    const title = prompt('اسم العرض:');
    const date = prompt('تاريخ العرض:');
    const time = prompt('وقت العرض:');
    const priceStr = prompt('سعر التذكرة:');
    const price = parseFloat(priceStr || '0');

    if (!title || !date || !time || isNaN(price)) return;

    this.showService.addShow({ title, date, time, price, theatre_id: this.theatreId })
      .subscribe(() => this.loadTheatre());
  }
}
