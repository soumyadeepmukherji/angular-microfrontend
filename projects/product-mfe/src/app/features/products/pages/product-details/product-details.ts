import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../../core/product.service';
import { Product } from '../../../../../../../../dist/shop-core/types/shop-core';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit{
  private route = inject(ActivatedRoute)
  private productService = inject(ProductService)
  private cdr = inject(ChangeDetectorRef)

  product: Product | null = null
  loading = false
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid product ID';
      return;
    }

    this.loading = true;

    this.productService.getProductById(id).subscribe({
      next: (res) => {
        this.product = res
        this.loading = false
        console.log(this.product)
        this.cdr.markForCheck()
      },
      error: (err) => {
        console.log(err)
        this.errorMessage = 'Unable to load product details';
        this.loading = false;
        this.cdr.markForCheck()
      }
    })
  }
}
