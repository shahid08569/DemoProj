import { Component, Input, input } from '@angular/core';
import { IonHeader, IonToolbar,IonButton, IonTitle, IonContent, IonItem, IonLabel, IonToggle, IonButtons } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonButtons, IonToggle, IonButton,IonLabel, IonItem, IonHeader, IonToolbar,IonButton, IonTitle, IonContent],
})
export class Tab1Page {
  @Input() msg!:string;
  constructor() {
    console.log(this.msg)
  }
  
  myFunc(){
    console.log("shahid")
  }
}
