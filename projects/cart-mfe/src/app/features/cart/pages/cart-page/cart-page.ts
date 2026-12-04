import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CartService } from 'shop-core';
import { CartItem } from '../../components/cart-item/cart-item';
import { CartSummary } from '../../components/cart-summary/cart-summary';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CartItem,
    CartSummary
  ],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css'
})
export class CartPage {

  private cartService = inject(CartService);

  // Get cart items from CartService
  cartItems = this.cartService.cartItems;

  constructor() {
    console.log('Cart Page - CartService:', this.cartService);
    console.log('Cart Page - Items:', this.cartItems());

    console.log('Cart Page Service ID:', this.cartService.getDebugId());
    console.log('Cart Page Items:', this.cartService.cartItems());
  }

  // Calculate subtotal
  get subtotal(): number {
    return this.cartItems().reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );
  }

  // Calculate total quantity of products
  get totalItems(): number {
    return this.cartItems().reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
}