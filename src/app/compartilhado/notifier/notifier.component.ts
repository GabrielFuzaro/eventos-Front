import { Component } from '@angular/core';
import { NotificacaoToast, NotifierService, TipoNotificacao } from 'src/app/services/notifier.service';

// Container global de Toasts CODIUB (components.md §13 — padrão sólido ngx-toastr):
// - Posição: canto superior direito (top: 12px, right: 12px)
// - Geometria: rounded-[3px], p-[15px], largura 300px, shadow-[0_0_12px_#999999]
// - Tipografia: Open Sans text-base font-bold leading-snug text-white
// - Ícones: SVG sólidos brancos 24x24 (h-6 w-6)
// - Cores:
//     sucesso -> bg-[#51A351] text-white
//     erro    -> bg-[#BD362F] text-white
//     aviso   -> bg-[#F89406] text-white
//     info    -> bg-[#2F96B4] text-white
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
        return 'bg-[#51A351] text-white';
      case 'erro':
        return 'bg-[#BD362F] text-white';
      case 'aviso':
        return 'bg-[#F89406] text-white';
      case 'info':
      default:
        return 'bg-[#2F96B4] text-white';
    }
  }
}
