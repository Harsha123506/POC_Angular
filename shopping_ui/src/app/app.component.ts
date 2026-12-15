import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginPageComponent } from './features/master-page/components/login-page/login-page.component';

@Component({
  selector: 'app-root',
  imports: [LoginPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'shopping_ui';
}
