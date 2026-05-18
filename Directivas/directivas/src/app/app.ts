import { Component, ChangeDetectorRef } from '@angular/core';

type EstadoAplicacion = 'pendiente' | 'cargando' | 'exito';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.scss']
})
export class App {

  estadoActual: EstadoAplicacion = 'pendiente';
  nombres: string[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  gestionarAccion(): void {
    if (this.estadoActual === 'exito') {
      this.borrarDatos();
    } else {
      this.cargarDatos();
    }
  }

  private cargarDatos(): void {
    this.estadoActual = 'cargando';
    this.cdr.detectChanges();         
    setTimeout(() => {
      this.nombres = ['Pinto', 'Madrid', 'Jhoan', 'Santiago'];
      this.estadoActual = 'exito';
      this.cdr.detectChanges();      
    }, 2000);
  }

  private borrarDatos(): void {
    this.estadoActual = 'cargando';
    this.cdr.detectChanges();
    setTimeout(() => {
      this.nombres = [];
      this.estadoActual = 'pendiente';
      this.cdr.detectChanges();
    }, 500);
  }

}