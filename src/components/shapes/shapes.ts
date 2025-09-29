import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,  // <-- Mark as standalone
  selector: 'app-shapes',
  imports: [FormsModule],
  templateUrl: './shapes.html',
  styleUrl: './shapes.css'
})
export class Shapes {

}
