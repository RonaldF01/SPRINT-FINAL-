import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  nome = '';

  senha = '';

  mensagemErro = '';

  constructor(
    private router: Router,
    private api: ApiService
  ) {}

  entrar() {

    this.api.login(this.nome, this.senha).subscribe({

      next: () => {

      this.api.setLogin(true);

      this.router.navigate(['/home']);

   },

      error: (erro) => {

        this.mensagemErro = erro.error.message;

      }

    });

  }

}