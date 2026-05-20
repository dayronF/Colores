import { Component, Output, EventEmitter } from '@angular/core';

interface Pigmento {
  nombre: string;
  hexPrincipal: string;
  hexClaro: string;
  hexBorde: string;
}

@Component({
  selector: 'app-colors',
  standalone: false,
  templateUrl: './colors.html',
  styleUrl: './colors.scss'
})
export class ColorsComponent {

  @Output() pigmentoElegido = new EventEmitter<Pigmento>();

  indiceActivo: number = 0;

  catalogo: Pigmento[] = [
    { nombre: 'Océano',   hexPrincipal: '#185FA5', hexClaro: '#E6F1FB', hexBorde: '#B5D4F4' },
    { nombre: 'Selva',    hexPrincipal: '#0F6E56', hexClaro: '#E1F5EE', hexBorde: '#9FE1CB' },
    { nombre: 'Amapola',  hexPrincipal: '#993556', hexClaro: '#FBEAF0', hexBorde: '#F4C0D1' },
    { nombre: 'Ámbar',    hexPrincipal: '#BA7517', hexClaro: '#FAEEDA', hexBorde: '#FAC775' },
  ];

  seleccionarPigmento(pigmento: Pigmento, indice: number): void {
    this.indiceActivo = indice;
    this.pigmentoElegido.emit(pigmento);
  }
}