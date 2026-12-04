import { Component, inject, input } from '@angular/core';
import { CartService, CartItem as CartItemModel } from 'shop-core';
@Component({
  imports: [],
  selector: 'app-cart-item',
  styleUrl: './cart-item.css',
  templateUrl: './cart-item.html',
})
export class CartItem {

  item = input.required<CartItemModel>();

  private cartService = inject(CartService);

  increaseQuantity() {
    const item = this.item();

    this.cartService.updateQuantity(
      item.product.id,
      item.quantity + 1
    );
  }

  decreaseQuantity() {
    const item = this.item();

    this.cartService.updateQuantity(
      item.product.id,
      item.quantity - 1
    );
  }

  removeItem() {
    this.cartService.removeFromCart(this.item().product.id);
  }
}
