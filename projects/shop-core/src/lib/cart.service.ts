import { Injectable, signal } from '@angular/core';
import { CartItem } from '../lib/models/cart-item.model';
import { Product } from '../lib/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private instanceId = Math.random().toString(36).substring(2, 9);

  constructor() {
    console.log('CartService created:', this.instanceId);
  }

  getDebugId() {
    return this.instanceId;
  }

  private cartState = signal<CartItem[]>([]);

  cartItems = this.cartState.asReadonly();

  addToCart(product: Product) {
    this.cartState.update(items => {
      const existingItem = items.find(
        item => item.product.id === product.id
      );

      if (existingItem) {
        return items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { product, quantity: 1 }];
    });
  }

  removeFromCart(productId: number) {
    this.cartState.update(items =>
      items.filter(item => item.product.id !== productId)
    );
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity < 1) return;

    this.cartState.update(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }

  clearCart() {
    this.cartState.set([]);
  }
}