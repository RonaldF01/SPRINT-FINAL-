import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  menuAberto = false;

  constructor(
    private router: Router,
    private api: ApiService
  ) {}

  toggleMenu() {
    this.menuAberto = true;
  }

  fecharMenu() {
    this.menuAberto = false;
  }

  irDashboard() {
    this.router.navigate(['/dashboard']);
  }

  logout() {
    this.api.setLogin(false);
    this.router.navigate(['/login']);
  }

}