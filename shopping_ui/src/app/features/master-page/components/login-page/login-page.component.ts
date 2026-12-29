import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../../../Shared/material/material.module';

type Mode = 'login' | 'register' | 'master';

@Component({
  selector: 'app-login-page',
  imports: [
    ReactiveFormsModule,
    MaterialModule,
    CommonModule
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);

  readonly mode = signal<Mode>('login');
  readonly hidePassword = signal(true);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly showLogin = signal(false);

  readonly loginForm = this.fb.nonNullable.group({
    userName: ['', Validators.required],
    password: ['', Validators.required],
    trustDevice: [false]
  });

  readonly registerForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  togglePassword(event: Event): void {
    event.preventDefault();
    this.hidePassword.update(v => !v);
  }

  switchMode(mode: Mode): void {
    switch (mode) {
      case 'master':
        this.showLogin.update(show => !show);
        break;
      case 'register':
      case 'login':
        this.mode.set(mode);
        break;
    }
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const { userName, password } = this.loginForm.getRawValue();
    this.begin();
    this.auth.login({ userName, password }).subscribe({
      next: () => {
        this.loading.set(false);
        this.successMessage.set('Signed in successfully.');
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set('login unsuccessful ');
      }

    });
   
  }
  private begin(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.loading.set(true);
  }


}
