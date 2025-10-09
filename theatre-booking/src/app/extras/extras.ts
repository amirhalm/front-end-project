
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExtrasService } from '../services/extra';
import { AuthService } from '../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-extras',
  templateUrl: './extras.html',
  imports: [CommonModule, FormsModule, RouterModule],
})
export class ExtrasComponent implements OnInit {
  extras: any[] = [];
  selectedExtras: any[] = [];
  bookingId!: number;
  isAdmin: boolean = false;

  constructor(
    private extrasService: ExtrasService,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.bookingId = +this.route.snapshot.paramMap.get('bookingId')!;
    this.isAdmin = this.authService.isAdmin();
    this.loadExtras();
  }

  loadExtras() {
    this.extrasService.getExtras().subscribe((res: any) => {
      if (res.status) this.extras = res.data;
    });
  }

  toggleExtra(extra: any, checked: boolean) {
    if (checked) this.selectedExtras.push({ extra_id: extra.id, total_price: extra.price });
    else this.selectedExtras = this.selectedExtras.filter(e => e.extra_id !== extra.id);
  }

  submitExtras() {
    if (!this.selectedExtras.length) {
      alert('اختر على الأقل إضافة واحدة');
      return;
    }

    this.extrasService.addExtras(this.bookingId, this.selectedExtras)
      .subscribe({
        next: res => { alert('تم إضافة الإضافات بنجاح'); this.router.navigate(['/theatres']); },
        error: err => { console.error(err); alert('حدث خطأ أثناء إضافة الإضافات'); }
      });
  }

 
addExtra() {
  if (!this.isAdmin) return;

  const name = prompt('اسم الإضافة:');
  const price = parseFloat(prompt('السعر:')!);

  if (!name || isNaN(price)) return;

  this.extrasService.createExtra({ name, price }).subscribe({
    next: res => {
      alert('تم إضافة الإضافة بنجاح ✅');
      this.loadExtras();
    },
    error: err => {
      console.error('خطأ أثناء الإضافة:', err);
      alert('حدث خطأ أثناء الإضافة');
    }
  });
}


  editExtra(extra: any) {
    const name = prompt('اسم الإضافة:', extra.name);
    const priceStr = prompt('السعر:', extra.price?.toString() || '');
    if (!priceStr) return;
    const price = parseFloat(priceStr);
    this.extrasService.updateExtra(extra.id, { name, price }).subscribe(() => this.loadExtras());
  }

  deleteExtra(extra: any) {
    if (confirm('هل تريد حذف هذه الإضافة؟')) this.extrasService.deleteExtra(extra.id).subscribe(() => this.loadExtras());
  }
}
