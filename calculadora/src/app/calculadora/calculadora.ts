import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora',
  standalone: false,
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.scss',
})
export class Calculadora {
  pantalla: string = '';

  agregar(valor: string) {
    this.pantalla += valor;
  }

  calcular() {
    try {
      if (this.pantalla.includes('/0')) {
        this.pantalla = 'Error';
        return;
      }

      let resultado = eval(this.pantalla);
      this.pantalla = resultado.toString();

    } catch {
      this.pantalla = 'Error';
    }
  }

  limpiar() {
    this.pantalla = '';
  }
}
