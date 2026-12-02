import { Component, Input } from '@angular/core';

export type TipoAviso = 'sucesso' | 'erro' | 'aviso' | 'info';

// Alerta contextual inline com ícone semântico.
@Component({
  selector: 'app-aviso',
  templateUrl: './aviso.component.html'
})
export class AvisoComponent {
  @Input() tipo: TipoAviso = 'info';
  @Input() mensagem = '';

  get classes(): string {
    switch (this.tipo) {
      case 'sucesso':
        return 'border-emerald-200 bg-emerald-50 text-emerald-800';
      case 'erro':
        return 'border-red-300 bg-red-50 text-red-700';
      case 'aviso':
        return 'border-amber-200 bg-amber-50 text-amber-800';
      case 'info':
      default:
        return 'border-brand-border bg-brand-soft/60 text-ink';
    }
  }

  get classesIcone(): string {
    switch (this.tipo) {
      case 'sucesso':
        return 'text-emerald-700';
      case 'erro':
        return 'text-red-600';
      case 'aviso':
        return 'text-amber-700';
      case 'info':
      default:
        return 'text-brand';
    }
  }
}
