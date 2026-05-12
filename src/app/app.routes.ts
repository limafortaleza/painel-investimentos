import { Routes } from '@angular/router';
import { SimulacaoComponent } from './components/simulacao/simulacao.component';
import { HistoricoComponent } from './components/historico/historico.component';

export const routes: Routes = [
  { path: 'simular', component: SimulacaoComponent },
  { path: 'historico', component: HistoricoComponent },
  { path: '', redirectTo: '/simular', pathMatch: 'full' },
  { path: '**', redirectTo: '/simular', pathMatch: 'full' },
];
