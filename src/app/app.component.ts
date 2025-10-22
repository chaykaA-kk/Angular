import { Component } from '@angular/core';
import { RouterLink ,RouterOutlet } from '@angular/router';
import { TableauxComponent } from './tableaux/tableaux.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink,RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MesTableaux';
}