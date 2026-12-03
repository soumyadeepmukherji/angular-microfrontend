import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../../../core/product.service';

@Component({
  imports: [ProductCard],
  selector: 'app-product-listing',
  styleUrl: './product-listing.css',
  templateUrl: './product-listing.html',
})
export class ProductListing implements OnInit{
  private productService = inject(ProductService)
  private cdr = inject(ChangeDetectorRef)

  products: any[] = []
  loading = false
  errormessage = ''

  ngOnInit(): void {
    this.loadProducts()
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
}
