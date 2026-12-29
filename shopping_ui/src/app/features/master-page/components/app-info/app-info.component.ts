import { Component } from '@angular/core';
import { MatIconModule  } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-app-info',
  imports: [MatIconModule, MatCardModule],
  templateUrl: './app-info.component.html', 
  styleUrl: './app-info.component.css'
})
export class AppInfoComponent {

}
