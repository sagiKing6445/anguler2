import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  // Required for ngIf, ngFor
import { Shape } from '../shape/shape';
import { Shapes } from '../shapes/shapes';

@Component({
  standalone: true,  // <-- Mark as standalone
  selector: 'app-shape-counter',
  templateUrl: './shape-counter.html',
  styleUrls: ['./shape-counter.css'],
  imports:[CommonModule,Shapes]
})
export class ShapeCounterComponent {
  shapes: Shape[] = [
    new Shape('Triangle', 3, 'button-triangle','triangle'),
  new Shape('Square', 4, 'button-square','square'),
  new Shape('Pentagon', 5, 'button-pentagon','pentagon'),
  new Shape('Hexagon', 6, 'button-hexagon','hexagon')
  ];
  // square = new Shape();
  // square.sides =0;
  // Pentagon = new Shape('Pentagon',5)
  // Hexagon = new Shape('Hexagon',6)

  // shapes = [
  //   { name: 'Triangle', sides: 3 },
  //   { name: 'Square', sides: 4 },
  //   { name: 'Pentagon', sides: 5 },
  //   { name: 'Hexagon', sides: 6 }
  // ];


  selectedShape: Shape | null = null;
  totalSides: number = 0;
  shapeSum: number = 0;
  showShape: Shapes | null =null;
  addedShapes: Shape[] = [];

  selectShape(shape: Shape) {
    
    if(this.shapeSum <40){
    this.selectedShape = shape;
    this.showShape = shape.shapeImage;
    this.totalSides += shape.sides;
    this.addedShapes.push(shape);
    this.shapeSum +=1;
    }
  }
}
