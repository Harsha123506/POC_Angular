import { Component } from '@angular/core';
import { MasterPageComponent } from './features/master-page/components/master-page/master-page.component';

@Component({
  selector: 'app-root',
  imports: [MasterPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'shopping_ui';
}
