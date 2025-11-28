import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  standalone: true,
  selector: 'app-auth-page',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './auth-page.component.html',
  styleUrl: './auth-page.component.scss'
})
export class AuthPageComponent implements OnInit {
  isLoginMode = true;

  loginData = {
    email: '',
    password: '',
    remember: false
  };

  registrationData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateRouteMode();
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateRouteMode();
      });
  }

  private updateRouteMode(): void {
    const currentUrl = this.router.url;
    this.isLoginMode = !currentUrl.includes('/register');
  }

  onSubmit(): void {
    if (this.isLoginMode) {
      console.log('Login:', this.loginData);
      // Handle login logic here
      this.router.navigate(['/']);
    } else {
      if (this.registrationData.password !== this.registrationData.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      console.log('Register:', this.registrationData);
      // Handle registration logic here
      this.router.navigate(['/']);
    }
  }
}

