import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AppComponent } from './app.component';
import { AuthService } from './services/auth.service';
import { NotifierComponent } from './compartilhado/notifier/notifier.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ],
      declarations: [
        AppComponent,
        NotifierComponent
      ],
    }).compileComponents();
  });

  it('deve criar o componente raiz', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('deve renderizar a marca Plateia no cabeçalho e rodapé do layout principal', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const header = el.querySelector('header');
    const footer = el.querySelector('footer');

    expect(header?.textContent).toContain('Plateia');
    expect(header?.textContent).toContain('Agenda de eventos');
    expect(footer?.textContent).toContain('Plateia');
  });

  it('deve exibir selo de Administrador e dados do usuário autenticado na área interna', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const authService = TestBed.inject(AuthService);

    spyOn(authService, 'estaLogado').and.returnValue(true);
    spyOn(authService, 'isAdmin').and.returnValue(true);
    spyOn(authService, 'getUsername').and.returnValue('ana.silva');
    app.areaEventos = true;
    app.rotaAutenticacao = false;
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('header')?.textContent).toContain('Administrador');
    expect(el.querySelector('header')?.textContent).toContain('ana.silva');
    expect(app.iniciaisUsuario).toBe('AS');
  });

  it('deve ocultar a barra de navegação principal quando estiver em rota de autenticação', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.rotaAutenticacao = true;
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('header')).toBeNull();
    expect(el.querySelector('footer')?.textContent).toContain('Plateia');
  });

  it('deve alternar o menu móvel e fechá-lo ao acionar fecharMenu', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.menuAberto).toBeFalse();

    app.alternarMenu();
    expect(app.menuAberto).toBeTrue();

    app.fecharMenu();
    expect(app.menuAberto).toBeFalse();
  });
});
