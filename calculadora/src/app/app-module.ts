import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Calculadora } from './calculadora/calculadora';
import { Boton } from './boton/boton';
import { Pantalla } from './pantalla/pantalla';

@NgModule({
  declarations: [App, Calculadora, Boton, Pantalla],
  imports: [BrowserModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
