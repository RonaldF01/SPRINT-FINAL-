import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private api = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  getVehicles(): Observable<any> {
    return this.http.get(`${this.api}/vehicles`);
  }

  getVehicleData(vin: string): Observable<any> {
    return this.http.post(`${this.api}/vehicleData`, {
      vin
    });
  }

  login(nome: string, senha: string): Observable<any> {

    return this.http.post(`${this.api}/login`, {
      nome,
      senha
    });

  }

  setLogin(status: boolean) {

    localStorage.setItem('logado', status.toString());

  }

  isLogged(): boolean {

    return localStorage.getItem('logado') === 'true';

  }

}