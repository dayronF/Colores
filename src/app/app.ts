import { Component } from '@angular/core';

interface Pigmento {
  nombre: string;
  hexPrincipal: string;
  hexClaro: string;
  hexBorde: string;
}

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {

  pigmentoVigente: Pigmento = {
    nombre: 'Océano',
    hexPrincipal: '#185FA5',
    hexClaro: '#E6F1FB',
    hexBorde: '#B5D4F4'
  };

  recibirPigmento(pigmento: Pigmento): void {
    this.pigmentoVigente = pigmento;
  }
}