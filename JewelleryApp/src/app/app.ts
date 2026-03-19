import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    Header,
    Footer,
    Hero,
    Product
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('JewelleryApp');
}
