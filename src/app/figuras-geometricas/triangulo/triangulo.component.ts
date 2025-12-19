import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText 
} from '@ionic/angular/standalone';
import { TrianguloEscaleno } from '../figuras'; 

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonCard, IonCardHeader, 
    IonCardTitle, IonCardSubtitle, IonCardContent, 
    IonImg, IonItem, IonInput, IonButton, IonText
  ]
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  resultado: number | null = null;

  calcular() {
    if (this.ladoA && this.ladoB && this.ladoC) {
      const tri = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
      this.resultado = tri.calcularPerimetro();
    }
  }
}