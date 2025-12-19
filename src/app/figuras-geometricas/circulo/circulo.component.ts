import { Component } from '@angular/core';
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText 
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Circulo } from '../figuras'; 

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
    IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText,
    FormsModule, CommonModule
  ]
})
export class CirculoComponent {
  radioValor: number | null = null;
  resultado: number | null = null;
  
  constructor() {}

  calcular() {
    if (this.radioValor) {
      // Instanciamos la clase según el diagrama que se menciona en el isntructivo UML
      const miCirculo = new Circulo("Círculo", this.radioValor);
      this.resultado = miCirculo.calcularPerimetro();
    }
  }
}