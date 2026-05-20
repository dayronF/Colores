import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Pigmento {
  nombre: string;
  hexPrincipal: string;
  hexClaro: string;
  hexBorde: string;
}

@Component({
  selector: 'app-chart',
  standalone: false,
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent {

  @Input() set pigmento(valor: Pigmento) {
    this.pigmentoActivo = valor;
  }

  pigmentoActivo: Pigmento = {
    nombre: 'Océano',
    hexPrincipal: '#185FA5',
    hexClaro: '#E6F1FB',
    hexBorde: '#B5D4F4'
  };

  get estiloMarco() {
    return {
      background: this.pigmentoActivo.hexClaro,
      'border-color': this.pigmentoActivo.hexBorde
    };
  }

  get estiloNucleo() {
    return {
      background: this.pigmentoActivo.hexPrincipal + '30',
      'border-color': this.pigmentoActivo.hexPrincipal + '90'
    };
  }
}