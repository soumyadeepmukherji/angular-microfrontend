import { Routes } from '@angular/router';

export const product_routes: Routes = [

    {
        path: '',
        loadComponent: () => import('./features/products/pages/product-listing/product-listing').then(m => m.ProductListing)
    },
    {
        path: ':id',
        loadComponent: () => import('./features/products/pages/product-details/product-details').then(m => m.ProductDetails)
    }
];
