import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chart',
  standalone: false,
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent {

  @Input() colorActual: string = '#2980B9';

}