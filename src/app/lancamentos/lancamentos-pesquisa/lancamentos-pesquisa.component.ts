import {Component, OnInit, ViewChild} from '@angular/core';
import {LancamentoFiltro, LancamentoService} from '../lancamento.service';
import { LazyLoadEvent, ConfirmationService } from 'primeng/api';
import {MessageService} from 'primeng/api';
import { ErrorHandlerService } from '../../core/error-handler.service';

@Component({
  selector: 'app-lancamentos-pesquisa',
  templateUrl: './lancamentos-pesquisa.component.html',
  styleUrls: ['./lancamentos-pesquisa.component.css']
})


export class LancamentosPesquisaComponent  implements OnInit {

  lancamentos = []; // essa variavel esta ligada a tela para poder popular a tabela
  filtro = new LancamentoFiltro();
  totalRegistros = 0;
  @ViewChild('tabela') grid; // referencia a tabela do primeNG

  // Injetando o serviço de lançamento para ter acesso aos metodos
  constructor(
    private lancamentoService: LancamentoService,
    private errorHandler: ErrorHandlerService,
    private messageService: MessageService,
    private confirmation: ConfirmationService
  ) {}

  // Metodo responsavel por iniciar o metodo pesquisar() assim que esse componente for inicializado
  ngOnInit() {

  }


  pesquisar(pagina = 0) {
    this.filtro.pagina = pagina; // definindo a pagina atual do filtro

    this.lancamentoService.pesquisar(this.filtro)
      .then(resultado => {
        this.lancamentos = resultado.lancamentos;
        this.totalRegistros = resultado.total;
      })
      .catch(erro => this.errorHandler.handle(erro));
  }

  aoMudarPagina(event: LazyLoadEvent) {
    const pagina = event.first / event.rows; // calculando a pagina atual
    this.pesquisar(pagina);
  }

  // excluir(lancamento: any) {
  //   this.lancamentoService.excluir(lancamento.codigo)
  //     .then(() => {
  //       if (this.grid.first === 0) {
  //         this.pesquisar();
  //       } else {
  //         this.grid.first = 0;
  //       }
  //
  //       this.toasty.success('Lançamento excluído com sucesso!');
  //     });
  // }

  confirmarExclusao(lancamento: any) {
    this.confirmation.confirm({
      message: 'Tem certeza que deseja excluir?',
      accept: () => {
        this.excluir(lancamento);
      }
    });
  }

  excluir(lancamento: any) {
    this.lancamentoService.excluir(lancamento.codigo)
      .then(() => {
        if (this.grid.first === 0) {
          this.pesquisar();
        } else {
          this.grid.first = 0;
        }

        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Lançamento excluído com sucesso!' });
      })
      .catch(erro => this.errorHandler.handle(erro));
  }

}
