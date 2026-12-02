import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotifierService } from 'src/app/services/notifier.service';
import { NotifierComponent } from './notifier.component';

describe('NotifierComponent', () => {
  let component: NotifierComponent;
  let fixture: ComponentFixture<NotifierComponent>;
  let notifier: NotifierService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NotifierComponent]
    }).compileComponents();

    notifier = TestBed.inject(NotifierService);
    fixture = TestBed.createComponent(NotifierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    notifier.limpar();
  });

  it('deve renderizar os 4 tipos de toast com as cores semânticas, geometria e roles do padrão Plateia', () => {
    notifier.sucesso('Evento cadastrado com sucesso', 0);
    notifier.erro('Erro ao carregar eventos', 0);
    notifier.aviso('Sessão prestes a expirar', 0);
    notifier.info('Atualização disponível', 0);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const cards = host.querySelectorAll('[role="status"], [role="alert"]');
    expect(cards.length).toBe(4);

    // Sucesso: bg-brand + text-white + border-brand-hover + rounded-xl + role="status"
    expect(cards[0].getAttribute('role')).toBe('status');
    expect(cards[0].className).toContain('bg-brand');
    expect(cards[0].className).toContain('text-white');
    expect(cards[0].className).toContain('border-brand-hover');
    expect(cards[0].className).toContain('rounded-xl');

    // Erro: bg-red-700 + text-white + role="alert"
    expect(cards[1].getAttribute('role')).toBe('alert');
    expect(cards[1].className).toContain('bg-red-700');
    expect(cards[1].className).toContain('text-white');

    // Aviso: bg-amber-600 + text-white + role="status"
    expect(cards[2].getAttribute('role')).toBe('status');
    expect(cards[2].className).toContain('bg-amber-600');
    expect(cards[2].className).toContain('text-white');

    // Info: bg-ink + text-white + role="status"
    expect(cards[3].getAttribute('role')).toBe('status');
    expect(cards[3].className).toContain('bg-ink');
    expect(cards[3].className).toContain('text-white');
  });

  it('deve remover a notificação ao clicar no card do toast', () => {
    notifier.sucesso('Alterações salvas', 0);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const cardToast = host.querySelector('[role="status"]') as HTMLElement;
    expect(cardToast).toBeTruthy();

    cardToast.click();
    fixture.detectChanges();

    expect(host.querySelectorAll('[role="status"]').length).toBe(0);
  });
});
