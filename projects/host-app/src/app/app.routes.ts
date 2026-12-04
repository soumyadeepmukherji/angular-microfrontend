import { Routes } from '@angular/router';
import { RegisterComponent } from './features/auth/register/register';
import { Login } from './features/auth/login/login';
import { Home } from './features/pages/home/home';
import { authGuardGuard } from './core/guards/auth.guard-guard';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'registration',
        pathMatch: 'full'
    },
    {
        path: 'registration',
        component: RegisterComponent
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'home',
        component: Home,
        canActivate: [authGuardGuard]
    },
    {
        path: 'products',
        loadChildren: () => loadRemoteModule('productMfe','./Routes').then(m => m.product_routes)
    },
    {
    path: 'cart',
    loadChildren: () => loadRemoteModule('cartMfe', './Routes').then(m => m.cart_routes)
    }
];
