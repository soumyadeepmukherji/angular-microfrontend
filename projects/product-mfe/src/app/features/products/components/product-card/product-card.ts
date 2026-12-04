import { Component, inject, Input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { StarFillIcon } from 'primeng/icons';
import { TagModule } from 'primeng/tag';
import { ArrowUpRight } from '@primeicons/angular/arrow-up-right';
import { ShoppingCart } from '@primeicons/angular/shopping-cart';
import { Product } from 'shop-core';
import { Router } from '@angular/router';

@Component({
  imports: [CardModule,TagModule,ButtonModule,StarFillIcon,ArrowUpRight,ShoppingCart],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  private router = inject(Router)
  @Input({ required: true }) product!: Product;

  viewDetails() {
    this.router.navigate(['/products', this.product.id]);
  }

  addToCart = output<Product>();

  onAddToCart() {
    this.addToCart.emit(this.product);
  }
}
