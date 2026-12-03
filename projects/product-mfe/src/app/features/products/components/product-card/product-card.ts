import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { StarFillIcon } from 'primeng/icons';
import { TagModule } from 'primeng/tag';
import { ArrowUpRight } from '@primeicons/angular/arrow-up-right';
import { ShoppingCart } from '@primeicons/angular/shopping-cart';

@Component({
  imports: [CardModule,TagModule,ButtonModule,StarFillIcon,ArrowUpRight,ShoppingCart],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {}
