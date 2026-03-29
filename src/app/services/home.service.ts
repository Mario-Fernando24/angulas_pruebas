import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(private http: HttpClient) {}

  getOrdenes() {
      const token = localStorage.getItem('token'); 

      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });

      return this.http.get<any>(`${environment.apiUrl}/tecnico/agenda?fecha=2026-03-28`, { headers });
    }
  
  
}








