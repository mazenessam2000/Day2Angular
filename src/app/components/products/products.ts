import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})

export class Products {
  products: Iproduct[];
  categories: Icategory[];
  selectedCategoryId = 0;

  constructor() {
    this.products = [
      {
        id: 1,
        name: 'Classic Black Suit',
        price: 199.99,
        image: 'assets/images/classicblacksuit.png',
        categoryId: 1,
        quantity: 10
      },
      {
        id: 2,
        name: 'Navy Blue Suit',
        price: 219.99,
        image: 'assets/images/navybluesuit.png',
        categoryId: 2,
        quantity: 15
      },
      {
        id: 3,
        name: 'Grey Casual Blazer',
        price: 129.99,
        image: 'assets/images/greycasualblazer.png',
        categoryId: 3,
        quantity: 20
      },
      {
        id: 4,
        name: 'Wedding Tuxedo',
        price: 349.99,
        image: 'assets/images/weddingtuxedo.png',
        categoryId: 4,
        quantity: 5
      },
      {
        id: 5,
        name: 'Casual White Shirt',
        price: 49.99,
        image: 'assets/images/casualwhiteshirt.png',
        categoryId: 5,
        quantity: 1
      },
      {
        id: 6,
        name: 'Slim Fit Charcoal Suit',
        price: 189.99,
        image: 'assets/images/slimfitcharcoalsuit.png',
        categoryId: 1,
        quantity: 5
      }
    ],
      this.categories = [
        { id: 1, name: 'Category 1' },
        { id: 2, name: 'Category 2' },
        { id: 3, name: 'Category 3' },
        { id: 4, name: 'Category 4' },
        { id: 5, name: 'Category 5' },
      ];
  }

  get filteredProducts() {

    if (this.selectedCategoryId == 0) {
      return this.products;
    }

    return this.products.filter(
      product => product.categoryId == this.selectedCategoryId
    );
  }

  BuyProduct(product: Iproduct) {
    if (product.quantity > 0) {
      product.quantity--;
    }
  }
}
