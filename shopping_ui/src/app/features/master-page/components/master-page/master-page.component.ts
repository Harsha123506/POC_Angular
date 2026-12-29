import { Component } from '@angular/core';
import { AppInfoComponent } from '../app-info/app-info.component';
import { LoginPageComponent } from '../login-page/login-page.component';

@Component({
  selector: 'app-master-page',
  imports: [AppInfoComponent, LoginPageComponent],
  templateUrl: './master-page.component.html',
  styleUrl: './master-page.component.css'
})
export class MasterPageComponent {
}
