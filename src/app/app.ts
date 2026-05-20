import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {

  colorSeleccionado: string = '#2980B9';

  cambiarColor(color: string) {
    this.colorSeleccionado = color;
  }
}