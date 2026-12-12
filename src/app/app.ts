import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private auth = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  protected readonly title = signal('SniperLab');
  protected readonly user = this.auth.user;
  protected readonly isLoggedIn = this.auth.isLoggedIn;

  logout(): void {
    this.auth.logout().subscribe({
      next: () => {
        this.snackBar.open('Logged out', 'OK', { duration: 2000 });
        this.router.navigate(['/strategies']);
      },
      error: () => {
        this.auth.clear();
        this.router.navigate(['/strategies']);
      },
    });
  }
}