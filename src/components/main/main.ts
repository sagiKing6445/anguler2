import { Component } from '@angular/core';
import { Shapes } from '../shapes/shapes';
import { ShapeCounterComponent } from '../shape-counter/shape-counter'
import { Footer } from '../footer/footer';
import { Background } from '../background/background';

@Component({
  standalone: true,  // <-- Make this component standalone
  selector: 'app-main',
  imports: [Shapes,ShapeCounterComponent,Footer,Background],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main  {
  content: string = 'Welcome to the main content area.';  
  title: string = 'Main Content Section';

}
