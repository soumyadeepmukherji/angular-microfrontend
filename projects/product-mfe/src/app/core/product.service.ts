import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductResponse, Product } from 'shop-core';

@Injectable({providedIn: 'root'})
export class ProductService {
    PRODUCT_API = 'https://dummyjson.com/products'

    private http = inject(HttpClient)

    getProducts(): Observable<ProductResponse>{
        return this.http.get<ProductResponse>(this.PRODUCT_API)
    }

    getProductById(id: number): Observable<Product> {
        return this.http.get<Product>(`${this.PRODUCT_API}/${id}`);
    }
}
