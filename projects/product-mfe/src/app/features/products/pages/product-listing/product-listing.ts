import { Component } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'app-product-listing',
  styleUrl: './product-listing.css',
  templateUrl: './product-listing.html',
})
export class ProductListing {}
