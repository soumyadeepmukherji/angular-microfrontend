import { Routes } from '@angular/router';

export const cart_routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/cart/pages/cart-page/cart-page')
        .then(m => m.CartPage)
  }
];