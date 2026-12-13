import { Routes } from '@angular/router';
import { StrategyList } from './strategies/strategy-list';
import { StrategyForm } from './strategies/strategy-form';
import { SnipeList } from './snipes/snipe-list';
import { SnipeForm } from './snipes/snipe-form';
import { authGuard } from './services/auth.guard';
import { Login } from './auth/login';
import { Register } from './auth/register';


export const routes: Routes = [
  { path: '', redirectTo: 'strategies', pathMatch: 'full' },
  { path: 'strategies', component: StrategyList, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'strategies/new', component: StrategyForm, canActivate: [authGuard] },
  { path: 'strategies/:id/edit', component: StrategyForm, canActivate: [authGuard] },
  { path: 'snipes', component: SnipeList, canActivate: [authGuard] },
  { path: 'snipes/new', component: SnipeForm, canActivate: [authGuard] },
  { path: 'snipes/:id/edit', component: SnipeForm, canActivate: [authGuard] },
  { path: '**', redirectTo: 'strategies' },
];
