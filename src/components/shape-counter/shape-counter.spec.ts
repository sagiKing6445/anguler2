import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShapeCounterComponent } from './shape-counter';

describe('ShapeCounter', () => {
  let component: ShapeCounterComponent;
  let fixture: ComponentFixture<ShapeCounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShapeCounterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShapeCounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
