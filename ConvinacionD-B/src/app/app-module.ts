import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Cuadrado } from './cuadrado/cuadrado';
import { Boton } from './boton/boton';

@NgModule({
  declarations: [App, Cuadrado, Boton],
  imports: [BrowserModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
