import { Component, signal } from '@angular/core';
import { Header } from '../components/header/header';
import { Footer } from '../components/footer/footer';
import { Main } from '../components/main/main';
@Component({
  selector: 'app-root',
  imports: [Header,Footer,Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  x: number=20;
  y: number =10;
  protected readonly title ="niggerballs";
}
