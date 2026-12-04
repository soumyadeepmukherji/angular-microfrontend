import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [DecimalPipe],
  selector: 'app-cart-summary',
  styleUrl: './cart-summary.css',
  templateUrl: './cart-summary.html',
})
export class CartSummary {
  subtotal = input.required<number>();
  totalItems = input.required<number>();
}
