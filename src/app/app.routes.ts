import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { FormComponent } from './pages/form/form';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'form', component: FormComponent }
];