import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonicModule} from '@ionic/angular';
import { IonHeader, IonToolbar,IonItem, IonTitle, IonContent, IonList,IonSelect,IonSelectOption } from '@ionic/angular/standalone';
import { CirculoComponent } from '../figuras-geometricas/circulo/circulo.component';
import { TrianguloComponent } from '../figuras-geometricas/triangulo/triangulo.component';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ IonContent, 
    IonList, IonItem, IonSelect, IonSelectOption,
    FormsModule, CommonModule, 
    CirculoComponent, TrianguloComponent],
})
export class HomePage {
  tipoFigura:string = "";
  constructor() {}
}
