import { Component, HostListener } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  areaEventos = false;
  rotaAutenticacao = false;
  menuAberto = false;
  readonly ano = new Date().getFullYear();

  constructor(private router: Router, public authService: AuthService) {
    this.atualizarEstadoRota(this.router.url);
    this.router.events
      .pipe(filter(evento => evento instanceof NavigationEnd))
      .subscribe(evento => {
        const url = (evento as NavigationEnd).urlAfterRedirects;
        this.atualizarEstadoRota(url);
        this.menuAberto = false;
      });
  }

  private atualizarEstadoRota(url: string): void {
    this.areaEventos = url.startsWith('/eventos') || url.startsWith('/minha-conta');
    this.rotaAutenticacao = url.startsWith('/auth');
  }

  get primeiroNome(): string {
    return this.authService.getUsername();
  }

  get iniciaisUsuario(): string {
    const nome = this.primeiroNome.trim();
    if (!nome) {
      return 'P';
    }
    const partes = nome.split(/[.\s_-]+/).filter(Boolean);
    if (partes.length >= 2) {
      return `${partes[0][0]}${partes[1][0]}`.toUpperCase();
    }
    return nome.slice(0, 2).toUpperCase();
  }

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  @HostListener('document:keydown.escape')
  fecharMenu(): void {
    this.menuAberto = false;
  }

  logout(): void {
    this.authService.logout();
  }
}
