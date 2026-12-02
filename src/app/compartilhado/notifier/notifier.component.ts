import { Component } from '@angular/core';
import { NotificacaoToast, NotifierService, TipoNotificacao } from 'src/app/services/notifier.service';

// Container global de notificações em toast (padrão Plateia):
// - Posição: canto superior direito
// - Geometria: cartão arredondado com borda semântica e sombra flutuante
// - Duração: 3s com pausa no hover/foco
@Component({
  selector: 'app-notifier',
  templateUrl: './notifier.component.html'
})
export class NotifierComponent {

  readonly notificacoes$ = this.notifier.notificacoes$;

  constructor(public notifier: NotifierService) {}

  rastrearPorId(_indice: number, item: NotificacaoToast): number {
    return item.id;
  }

  classesCard(tipo: TipoNotificacao): string {
    switch (tipo) {
      case 'sucesso':
        return 'bg-brand text-white border-brand-hover';
      case 'erro':
        return 'bg-red-700 text-white border-red-800';
      case 'aviso':
        return 'bg-amber-600 text-white border-amber-700';
      case 'info':
      default:
        return 'bg-ink text-white border-stone-700';
    }
  }
}
