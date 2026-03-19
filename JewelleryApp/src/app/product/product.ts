import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
products = [
    {
      name: 'Diamond Ring',
      price: '$299',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7c7b1e3e6'
    },
    {
      name: 'Gold Necklace',
      price: '$499',
      image: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787'
    },
    {
      name: 'Elegant Earrings',
      price: '$199',
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638'
    }
  ];

}
