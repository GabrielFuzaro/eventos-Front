import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { first, firstValueFrom } from 'rxjs';
import { Categoria } from 'src/app/models/categoria';
import { agoraInputDataHora } from 'src/app/models/evento';
import { CategoriaService } from 'src/app/services/categoria.service';
import { EventoService } from 'src/app/services/evento.service';
import { NotifierService } from 'src/app/services/notifier.service';

@Component({
  selector: 'app-formulario-eventos',
  templateUrl: './formulario-eventos.component.html',
  styleUrls: ['./formulario-eventos.component.css']
})
export class FormularioEventosComponent implements OnInit {

  constructor(
    private eventoService: EventoService,
    private categoriaService: CategoriaService,
    private notifier: NotifierService
  ) {}

  @Output() eventoCadastradoOutput = new EventEmitter<void>();
  @Output() fecharOutput = new EventEmitter<void>();

  @ViewChild('campoNome') set campoNome(input: ElementRef<HTMLInputElement> | undefined) {
    input?.nativeElement.focus();
  }

  categorias: Categoria[] = [];
  enviando = false;
  dataMinima = agoraInputDataHora(); // A API não aceita data no passado

  eventoFormulario = new FormGroup({
    nome: new FormControl<string>('', Validators.required),
    local: new FormControl<string>('', Validators.required),
    capacidade_maxima: new FormControl(0, [Validators.required, Validators.min(1)]),
    data_evento: new FormControl<string | null>(null, Validators.required),
    categoriaId: new FormControl<number | null>(null, Validators.required)
  })

  ngOnInit(): void {
    this.listarCategorias();
  }

  async onSubmit(){

    if(this.eventoFormulario.invalid){
      this.notifier.showError("Preecnha todos os campos corretamente")
      return
    }

    const evento = {
      nome: this.eventoFormulario.value.nome!,
      local: this.eventoFormulario.value.local!,
      capacidade_maxima: this.eventoFormulario.value.capacidade_maxima!,
      data_evento: this.eventoFormulario.value.data_evento! + ':00-03:00',
      categoriaId: this.eventoFormulario.value.categoriaId!
    }

    this.enviando = true;

    this.eventoService.cadastrarEvento(evento)
    .subscribe({
      next: resultado => {
        this.eventoCadastradoOutput.emit();
        this.fecharOutput.emit();
        this.eventoFormulario.reset();
        this.enviando = false;
      },
      error: (erro) => {
        this.notifier.showError("Erro ao cadastrar evento")
        this.enviando = false;
      }
    });

  }

  invalido(campo: string): boolean {
    const controle = this.eventoFormulario.get(campo);
    return !!controle && controle.invalid && controle.touched;
  }


  async listarCategorias(): Promise<void> {
    try {
      this.categorias = await firstValueFrom(this.categoriaService.listarCategorias());
    } catch {
      this.notifier.erro('Não foi possível carregar as categorias');
    }
  }
}
