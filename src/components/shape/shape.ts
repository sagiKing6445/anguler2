import { Component } from '@angular/core';
import { Shapes } from '../shapes/shapes';

@Component({
  selector: 'app-shape',
  imports: [],
  templateUrl: './shape.html',
  styleUrl: './shape.css'
})
export class Shape {
  constructor(public name: string = '', public sides: number = 0,public cssClass: string = '' ,public shapeImage: Shapes | null = null) {}
}
