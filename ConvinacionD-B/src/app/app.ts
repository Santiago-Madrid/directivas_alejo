import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  colorActual: string = '';

  datos = [
    { color: '#FF0000', nombre: 'ROJO' },
    { color: '#00FF00', nombre: 'VERDE' },
    { color: '#0000FF', nombre: 'AZUL' }
  ];

  cambiarColorDelCuadrado(colorRecibido: string): void {
    this.colorActual = colorRecibido;
  }
}
