import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard';
import { TeamList } from './components/team-list/team-list';
import { ResultsComponent } from './components/results/results';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'user', component: UserDashboardComponent },
  { path: 'teams', component: TeamList },
  { path: 'results', component: ResultsComponent },
  { path: '**', redirectTo: 'login' }
];
