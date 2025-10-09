
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './component/login/login';
import { RegisterComponent } from './component/register/register';
import { TheatresComponent } from './component/theatres/theatres';
import { TheatreDetailsComponent } from './component/theatres-detail/theatre-details';
import { BookingComponent } from './component/booking/booking';
import { AuthGuard } from './guards/auth-guard';
import { ExtrasComponent } from './extras/extras';
import { ShowsComponent } from './shows/shows';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'theatres', component: TheatresComponent, canActivate: [AuthGuard] },
  { path: 'theatre-details/:id', component: ShowsComponent, canActivate: [AuthGuard] }, // هنا ShowsComponent بدل TheatreDetailsComponent
  { path: 'booking/:id', component: BookingComponent, canActivate: [AuthGuard] },
  { path: 'extras/:bookingId', component: ExtrasComponent, canActivate: [AuthGuard] },
  { path: 'extras', component: ExtrasComponent },
  { path: '**', redirectTo: '/login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
