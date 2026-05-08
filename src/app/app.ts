import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [FormsModule]
})
export class App {
  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;

  suma() { this.resultado = this.numero1 + this.numero2; }
  resta() { this.resultado = this.numero1 - this.numero2; }
  multiplicacion() { this.resultado = this.numero1 * this.numero2; }
  division() {
    this.resultado = this.numero2 !== 0 ? this.numero1 / this.numero2 : 0;
  }
}