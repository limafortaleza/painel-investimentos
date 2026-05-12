import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HistoricoComponent } from './components/historico/historico.component';
import { SimulacaoComponent } from './components/simulacao/simulacao.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HistoricoComponent, SimulacaoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'painel-investimentos';
}
