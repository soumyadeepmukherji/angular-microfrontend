import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../../../core/product.service';
import { CartService, Product } from 'shop-core';

@Component({
  imports: [ProductCard],
  selector: 'app-product-listing',
  styleUrl: './product-listing.css',
  templateUrl: './product-listing.html',
})
export class ProductListing implements OnInit{
  private productService = inject(ProductService)
  private cartService = inject(CartService);
  private cdr = inject(ChangeDetectorRef)

  products: any[] = []
  loading = false
  errormessage = ''

  ngOnInit(): void {
    this.loadProducts()
    console.log('Product Service ID:', this.cartService.getDebugId());
    console.log('Product Cart:', this.cartService.cartItems());
  }

  loadProducts(){
    this.loading = true
    this.errormessage = ''

    this.productService.getProducts().subscribe({
      next: (res) => {
        this.products = res.products
        this.loading = false
        console.log(this.products)
        this.cdr.markForCheck()
      },
      error: (err) => {
        console.log(err)
        this.cdr.markForCheck()
      }
    })
  }

    addToCart(product: Product) {
    this.cartService.addToCart(product);
    console.log('Added to cart:', product);
    console.log('Cart items:', this.cartService.cartItems());
  }

}
