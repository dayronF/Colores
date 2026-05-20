import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-colors',
  standalone: false,
  templateUrl: './colors.html',
  styleUrl: './colors.scss'
})
export class ColorsComponent {

  @Output() colorElegido = new EventEmitter<string>();

  colores = [
    { nombre: 'Amarillo', valor: '#F5C518' },
    { nombre: 'Verde',    valor: '#27AE60' },
    { nombre: 'Azul',     valor: '#2980B9' },
    { nombre: 'Rojo',     valor: '#E74C3C' },
  ];

  elegirColor(color: string) {
    this.colorElegido.emit(color);
  }
}