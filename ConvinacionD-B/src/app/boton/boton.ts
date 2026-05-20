import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-boton',
  standalone: false,
  templateUrl: './boton.html',
  styleUrl: './boton.scss',
})
export class Boton {

  @Input() color: string = '';
  @Input() nombre: string = '';

  @Output() clickBtn = new EventEmitter<string>();

  enviarColor(): void {
    this.clickBtn.emit(this.color);
  }
}
