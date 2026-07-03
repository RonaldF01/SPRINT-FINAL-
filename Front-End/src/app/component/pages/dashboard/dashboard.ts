import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  menuAberto = false;

  veiculos: any[] = [];

  veiculoSelecionado: any = null;
  
  vinPorId: { [key: number]: string } = {
  1: '2FRHDUYS2Y63NHD22454',
  2: '2RFAASDY54E4HDU34874',
  3: '2FRHDUYS2Y63NHD22455',
  4: '2RFAASDY54E4HDU34875'
};

  dadosVeiculo: any = null;

  vin: string = '';

  vinBuscado: string = '';

  constructor(
    private router: Router,
    private api: ApiService
  ) {}

  ngOnInit(): void {

    this.api.getVehicles().subscribe({

      next: (res: any) => {
        this.veiculos = res.vehicles;
      },

      error: (err) => {
        console.error(err);
      }

    });

  }

  toggleMenu() {
    this.menuAberto = true;
  }

  fecharMenu() {
    this.menuAberto = false;
  }

  voltarHome() {
    this.router.navigate(['/home']);
  }

  logout() {
  this.api.setLogin(false);
  this.router.navigate(['/login']);
  }

  selecionarVeiculo(event: Event) {

  const id = Number((event.target as HTMLSelectElement).value);

  this.veiculoSelecionado = this.veiculos.find(
    veiculo => veiculo.id === id
  );

 }


buscarVeiculo() {

  if (!this.vin.trim()) {
  this.dadosVeiculo = null;
  this.vinBuscado = '';
  return;
  }

  this.api.getVehicleData(this.vin).subscribe({

   next: (res) => {
  this.dadosVeiculo = res;
  this.vinBuscado = this.vin;
  },

    error: (err) => {
      console.error(err);
    }

  });

}
}

