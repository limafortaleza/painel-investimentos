import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HistoricoComponent } from "./components/historico/historico.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HistoricoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'painel-investimentos';
}
