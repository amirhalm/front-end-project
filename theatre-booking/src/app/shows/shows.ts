
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ShowService } from '../services/show';
import { AuthService } from '../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-shows',
  templateUrl: './shows.html',
  imports: [CommonModule, FormsModule, RouterModule],
})
export class ShowsComponent implements OnInit {
  shows: any[] = [];
  theatreId!: number;
  isAdmin: boolean = false;

  constructor(
    private showService: ShowService,
    private route: ActivatedRoute,
    private router: Router,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.isAdmin = this.authService.isAdmin();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.theatreId = +id;
        this.loadShowsByTheatre(this.theatreId);
      } else this.loadShows();
    });
  }

  loadShows() {
    this.showService.getShows().subscribe((res: any) => {
      if (res.status) this.shows = res.data;
    });
  }

  loadShowsByTheatre(theatreId: number) {
    this.showService.getShowsByTheatre(theatreId).subscribe((res: any) => {
      this.shows = res.status ? res.data : [];
    });
  }
addShow() {
  if (!this.isAdmin) return;

  const title = prompt('اسم العرض:');
  const dateInput = prompt('تاريخ العرض (YYYY-MM-DD):');
  const time = prompt('وقت العرض (HH:MM):');
  const priceStr = prompt('السعر:');
  const price = priceStr ? parseFloat(priceStr) : 0;
  const theatreIdStr = prompt('رقم المسرح:');
  const theatre_id = theatreIdStr ? parseInt(theatreIdStr, 10) : 0;

  // ✅ تحقق من التاريخ
  const today = new Date();
  const showDate = new Date(dateInput ?? '');
  if (isNaN(showDate.getTime()) || showDate < today) {
    alert('❌ لا يمكن إضافة عرض بتاريخ قديم');
    return;
  }

  if (!title || !dateInput || !time || !price || !theatre_id) {
    alert('يجب إدخال جميع البيانات');
    return;
  }

  this.showService.addShow({ title, date: dateInput, time, price, theatre_id }).subscribe({
    next: () => {
      alert('✅ تم إضافة العرض بنجاح');
      this.loadShows();
    },
    error: (err) => {
      console.error('❌ خطأ أثناء إضافة العرض:', err);
      alert('حدث خطأ أثناء إضافة العرض');
    },
  });
}


  editShow(show: any) {
    if (!this.isAdmin) return;
    const title = prompt('اسم العرض:', show.title);
    if (!title) return;
    this.showService.updateShow(show.id, { title }).subscribe(() => this.loadShows());
  }

  deleteShow(show: any) {
    if (!this.isAdmin) return;
    if (confirm('هل تريد حذف هذا العرض؟')) {
      this.showService.deleteShow(show.id).subscribe(() => this.loadShows());
    }
  }

  book(showId: number) {
    this.router.navigate(['/booking', showId]);
  }

  extras(showId: number) {
    this.router.navigate(['/extras', showId]);
  }
}
