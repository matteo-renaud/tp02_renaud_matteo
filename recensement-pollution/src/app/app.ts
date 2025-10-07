import { Component, signal } from '@angular/core';
import { FormulairePollution } from './formulaire-pollution/formulaire-pollution';

@Component({
  selector: 'app-root',
  imports: [FormulairePollution],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('recensement-pollution');
}

//Ajout de la bibliothèque de composant PrimeFaces pour Angular
//Prime ng
//npm install primeng @primeuix/themes

//Primeng icon
//npm install primeicons

//Primeflex
//npm i primeflex