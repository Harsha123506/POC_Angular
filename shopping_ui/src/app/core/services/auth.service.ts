import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { HttpServiceService } from './http-service.service';
import { CreateUserRequest, LoginRequest } from '../models/auth.models';
import { environment } from '../../../environments/environment';

const TOKEN_KEY = 'jwtToken';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl; 
   private readonly token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));

  readonly isLoggedIn = computed(() => !!this.token());


login(request: LoginRequest): Observable<string> {
  return this.http
    .post(`${this.baseUrl}/login/login`, request, {
      responseType: 'text'
    })
    .pipe(
      tap((jwt: string) => {
        sessionStorage.setItem(TOKEN_KEY, jwt);
        this.token.set(jwt);
      })
    );
}


  createUser(request: CreateUserRequest): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/login/createUser`, request);
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
  }


}
