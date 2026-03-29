import { Injectable } from '@angular/core';
// Importa HttpClient para hacer peticiones HTTP al backend
import { HttpClient } from '@angular/common/http';
import { LoginResponse } from '../app/models/login-response.interface';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {}

  login(data: any): Observable<LoginResponse> {
  return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, data);
}
}
