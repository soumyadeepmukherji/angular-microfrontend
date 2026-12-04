

# ShopSphere – Microfrontend E-Commerce Application

ShopSphere is a frontend-based e-commerce application built using **Angular 22 and Microfrontend Architecture**. The application is divided into independently developed and maintained microfrontends that are integrated through a central Host application using **Native Federation**.

The project is being developed collaboratively by two developers.

## 🚀 Project Objectives

- Build a scalable e-commerce application using Angular Microfrontends.
- Understand communication between independently developed applications.
- Implement shared state management between Product, Cart, and Host applications.
- Use Native Federation to dynamically load remote applications.
- Build reusable UI components and maintain a consistent design system.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Angular 22 | Frontend framework |
| TypeScript | Programming language |
| SCSS | Styling |
| Angular Material | UI components |
| PrimeNG | UI components |
| Native Federation | Microfrontend integration |
| RxJS | Reactive state management |
| Angular Signals | Reactive state management |
| Git & GitHub | Version control |

## 🏗️ Project Architecture

ShopSphere follows a **Microfrontend Architecture** with one Host application and three remote applications.

```text
ShopSphere/
│
├── projects/
│   ├── host-app/
│   │
│   ├── product-mfe/
│   │
│   ├── cart-mfe/
│   │
│   ├── account-mfe/
│   │
│   └── shop-core/
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

### Applications and Responsibilities

#### 1. Host Application

The Host application acts as the main entry point of ShopSphere.

Responsibilities:
- Application layout and shell.
- Header, navigation, and footer.
- Main application routing.
- Loading remote applications.
- Global theme and styling.
- Displaying the cart item count.
- Common application-level configuration.

#### 2. Product MFE

Responsible for product-related functionality.

Responsibilities:
- Display product listings.
- Product details.
- Product search.
- Product filtering and sorting.
- Add products to cart.

#### 3. Cart MFE

Responsible for shopping cart functionality.

Responsibilities:
- Display cart items.
- Increase or decrease product quantities.
- Remove products from cart.
- Calculate subtotal and total price.
- Checkout interface.

#### 4. Account MFE

Responsible for user-related functionality.

Responsibilities:
- User login and registration.
- User profile.
- Account management.
- Order history.

#### 5. Shop Core Library

A shared Angular library for common functionality and contracts.

Responsibilities:
- Shared interfaces and models.
- Cart state service.
- Authentication state service.
- Common utilities.
- Shared contracts between microfrontends.

## 🔗 Microfrontend Communication

The applications communicate through shared services and reactive state management.

Example:

1. A user selects a product in Product MFE.
2. Product MFE calls the shared Cart State Service.
3. The service updates the cart state.
4. Cart MFE receives the updated cart items.
5. Host application updates the cart badge.

**Technologies used:**
- Angular Dependency Injection.
- RxJS BehaviorSubject.
- Shared Angular library.
- Native Federation for loading remote applications.

> Native Federation handles application integration and code sharing. It does not automatically synchronize application data. Shared state must be configured separately.

## 🌐 Application URLs

Each application runs on its own development port.

| Application | Port | Local URL |
|---|---:|---|
| Host | 4200 | http://localhost:4200 |
| Product MFE | 4201 | http://localhost:4201 |
| Cart MFE | 4202 | http://localhost:4202 |
| Account MFE | 4203 | http://localhost:4203 |

## ⚙️ Installation and Setup

### Prerequisites

- Node.js version compatible with Angular 22.
- npm.
- Angular CLI 22.
- Git.
- Visual Studio Code (recommended).

### 1. Clone the Repository

```bash
git clone <repository-url>
cd shopsphere
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Native Federation

```bash
npm install @angular-architects/native-federation@22 --save-dev
```

### 4. Configure Remote Applications

Run these commands from the workspace root:

```bash
ng g @angular-architects/native-federation:init --project product-mfe --port 4201 --type remote

ng g @angular-architects/native-federation:init --project cart-mfe --port 4202 --type remote

ng g @angular-architects/native-federation:init --project account-mfe --port 4203 --type remote
```

### 5. Configure the Host Application

```bash
ng g @angular-architects/native-federation:init --project host-app --port 4200 --type dynamic-host
```

> Run the federation initialization commands only when setting up a fresh workspace. They are not required every time you start the applications.

## ▶️ Running the Application

Open four separate terminals from the workspace root.

**Terminal 1 – Host Application**

```bash
ng serve host-app
```

**Terminal 2 – Product MFE**

```bash
ng serve product-mfe
```

**Terminal 3 – Cart MFE**

```bash
ng serve cart-mfe
```

**Terminal 4 – Account MFE**

```bash
ng serve account-mfe
```

Open the Host application:

```text
http://localhost:4200
```

Keep all remote applications running while testing the integrated application.

## 🧭 Application Routes

| Route | Application |
|---|---|
| `/` | Host / Home |
| `/products` | Product MFE |
| `/products/:id` | Product MFE |
| `/cart` | Cart MFE |
| `/checkout` | Cart MFE |
| `/login` | Account MFE |
| `/register` | Account MFE |
| `/profile` | Account MFE |
| `/orders` | Account MFE |

These are the planned application routes and will be configured through the Host and remote route definitions.

## 👨‍💻 Development Workflow

- Each developer works on their assigned application.
- Shared interfaces and service contracts are agreed upon before integration.
- Feature branches are used for development.
- Changes are reviewed before merging into the main branch.
- Integration testing is performed through the Host application.

## 2. Understanding Native Federation

Native Federation allows independently developed Angular applications to communicate and share modules at runtime.

In ShopSphere:

1. The Host application acts as the main application.
2. Product MFE exposes its routes.
3. Cart MFE exposes its routes.
4. The Host loads the exposed routes dynamically.
5. Users navigate between features without needing to combine all applications into one codebase.

### Architecture

```text
                 ShopSphere
                      |
                Host Application
                  localhost:4200
                      |
             Native Federation
                      |
             Remote Applications
                 /         \
                /           \
        Product MFE       Cart MFE
        Port: 4201        Port: 4202
             |                 |
       Product Routes     Cart Routes
       Product Listing    Cart Items
       Product Details    Quantity Update
```

---

## 3. Native Federation Configuration

### 3.1 Install Native Federation

Run from the workspace root:

```bash
npm install @angular-architects/native-federation@22 --save-dev
```

### 3.2 Configure Product MFE

In `projects/product-mfe/federation.config.mjs`:

```javascript
import {
  withNativeFederation,
  shareAll
} from '@angular-architects/native-federation';

export default withNativeFederation({
  name: 'productMfe',

  exposes: {
    './Routes': './projects/product-mfe/src/app/product.routes.ts'
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    })
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket'
  ],

  features: {
    ignoreUnusedDeps: true
  }
});
```

**Important:** The exposed file path must match the actual location of `product.routes.ts` relative to the workspace root.

### 3.3 Configure Host

In `projects/host-app/federation.config.mjs`, configure the Host application with its own name and shared dependencies.

```javascript
import {
  withNativeFederation,
  shareAll
} from '@angular-architects/native-federation';

export default withNativeFederation({
  name: 'hostApp',

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    })
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket'
  ],

  features: {
    ignoreUnusedDeps: true
  }
});
```

The shared dependency configuration should be consistent across applications.

### 3.4 Configure Federation Manifest

In `projects/host-app/public/federation.manifest.json` (use the actual location configured in your project):

```json
{
  "productMfe": "http://localhost:4201/remoteEntry.json",
  "cartMfe": "http://localhost:4202/remoteEntry.json"
}
```

The remote names must match the names used in the federation configurations.

### 3.5 Configure Host Bootstrap

In Host `main.ts`:

```typescript
import { initFederation } from '@angular-architects/native-federation';

initFederation('federation.manifest.json', {
  hostRemoteEntry: {
    url: './remoteEntry.json'
  }
})
  .then(() => import('./bootstrap'))
  .catch((err) => {
    console.error('Federation initialization failed:', err);
  });
```

In Host `bootstrap.ts`:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**Why this structure?**

The Host must initialize Native Federation before bootstrapping Angular so that remote modules can be resolved.

---

## 4. Exposing Product Routes

In Product MFE, expose the routes instead of exposing the entire application component.

Example `product.routes.ts`:

```typescript
import { Routes } from '@angular/router';

export const product_routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/products/pages/product-listing/product-listing')
        .then(m => m.ProductListing)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./features/products/pages/product-details/product-details')
        .then(m => m.ProductDetails)
  }
];
```

### Load Remote Routes in Host

In Host `app.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'products',
    loadChildren: () =>
      loadRemoteModule('productMfe', './Routes')
        .then(m => m.product_routes)
  }
];
```

### Resulting URLs

| URL | Functionality |
|---|---|
| `/products` | Product listing |
| `/products/1` | Product details |
| `/products/2` | Product details for product ID 2 |

The Host loads Product MFE routes dynamically when users navigate to `/products`.

---

## 5. PrimeNG Configuration in Microfrontends

PrimeNG configuration is important when using independently bootstrapped applications.

In this project, Product MFE exposes routes. It does not bootstrap its own Angular application when the Host loads those routes.

Therefore, the Host must also configure PrimeNG because the remote components execute within the Host's Angular application context.

### 5.1 Install PrimeNG Dependencies

```bash
npm install primeng @primeuix/themes primeicons
```

### 5.2 Configure PrimeNG in Host

In Host `app.config.ts`:

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { MessageService } from 'primeng/api';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: false
        }
      }
    }),

    MessageService
  ]
};
```

Keep the other existing providers in the application.

### 5.3 Configure PrimeNG in Product MFE

If Product MFE also runs independently, configure PrimeNG in its own `app.config.ts`:

```typescript
providePrimeNG({
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: false
    }
  }
})
```

### 5.4 Configure Global Styles

In Host `styles.css`:

```css
@import "tailwindcss";
@import "primeicons/primeicons.css";
```

Add the appropriate global styles to other applications when they run independently.

---

## 6. Problems Encountered and Solutions

### Problem 1: Remote Entry Path Error

**Error:**

```text
[removeUnusedDeps] Entry point './src/app/product.routes.ts' does not exist
```

**Cause:**

The exposed module path did not match the actual Product MFE file location.

**Solution:**

Correct the exposed path relative to the workspace root.

```javascript
exposes: {
  './Routes': './projects/product-mfe/src/app/product.routes.ts'
}
```

Always verify the actual directory structure before changing the path.

### Problem 2: Remote Not Initialized

**Error:**

```text
NFError: Remote 'productMfe' is not initialized.
```

**Cause:**

The Host could not resolve the remote module because federation initialization had not completed successfully.

**Solution:**

Initialize federation before importing the Angular bootstrap file.

```typescript
initFederation('federation.manifest.json', {
  hostRemoteEntry: {
    url: './remoteEntry.json'
  }
})
  .then(() => import('./bootstrap'))
  .catch(err => console.error(err));
```

Also verify that Product MFE is running and its remote entry is accessible:

```text
http://localhost:4201/remoteEntry.json
```

### Problem 3: PrimeNG Components Not Styled in Host

**Problem:**

PrimeNG components appeared without the expected Aura styling when Product MFE was loaded through Host.

**Cause:**

The Product MFE exposes routes, not a separately bootstrapped application. Its `app.config.ts` is therefore not automatically executed when the Host loads the remote routes.

**Solution:**

Configure `providePrimeNG()` in the Host `app.config.ts` as well.

```typescript
providePrimeNG({
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: false
    }
  }
})
```

This ensures that the Host application provides the PrimeNG theme for the remotely loaded components.

### Problem 4: PrimeIcons CSS Import Error

**Error:**

```text
Can't resolve 'primeicons/primeicons.css'
```

**Cause:**

The PrimeIcons package was not installed or was unavailable in the workspace dependencies.

**Solution:**

Install PrimeIcons:

```bash
npm install primeicons
```

Then add:

```css
@import "primeicons/primeicons.css";
```

### Problem 5: Angular Component ID Collision

**Error:**

```text
NG0912: Component ID generation collision detected.
```

Examples included:

```text
Header2
Footer2
Fluid2
Badge2
Spinner
Button2
Card2
```

**Cause:**

Angular detected components with identical component metadata and selectors across the federated applications.

**Investigation:**

Check whether dependencies are shared correctly across Host and Product MFE.

Example shared configuration:

```javascript
shared: {
  ...shareAll({
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto'
  })
}
```

**Important:** This warning is separate from the missing Aura styling. Sharing dependencies is an investigation/fix strategy, not proof that every component collision is resolved. If the warning remains, inspect duplicate package instances and component definitions.

---

## 7. Dependency Verification

To inspect installed versions:

```bash
npm ls primeng @primeuix/themes @angular/core
```

Versions observed during troubleshooting:

```text
@angular/core       22.3.0
primeng             22.1.6
@primeuix/themes    3.1.1
```

The output showed a deduplicated Angular core dependency.

---

## 8. Running the Applications

Open separate terminals from the workspace root.

**Terminal 1 – Product MFE**

```bash
ng serve product-mfe --port 4201
```

**Terminal 2 – Cart MFE**

```bash
ng serve cart-mfe --port 4202
```

**Terminal 3 – Host**

```bash
ng serve host-app --port 4200
```

Open:

```text
http://localhost:4200
```

## 10. Key Learning

1. Native Federation shares application modules at runtime; it does not automatically synchronize application state.
2. Exposing routes is different from exposing an entire Angular application.
3. Remote routes loaded into the Host execute within the Host's Angular application context.
4. PrimeNG configuration must be available in the application that bootstraps the remotely loaded components.
5. Global CSS and theme configuration are separate concerns.
6. Dependency sharing is important when multiple microfrontends use the same Angular and UI libraries.
7. Component ID collision warnings should be investigated separately from missing CSS.

**Project:** ShopSphere  
**Architecture:** Angular Microfrontend Architecture  
**Federation:** Native Federation  
**Styling:** PrimeNG Aura + Tailwind CSS

## 📌 Current Development Plan

- [ ] Create Angular workspace.
- [ ] Generate Host, Product, Cart, and Account applications.
- [ ] Configure Angular Material and PrimeNG.
- [ ] Install and configure Native Federation.
- [ ] Configure Host routing and remote loading.
- [ ] Build common application layout.
- [ ] Develop Product MFE.
- [ ] Develop Cart MFE.
- [ ] Develop Account MFE.
- [ ] Create Shop Core shared library.
- [ ] Implement shared cart state.
- [ ] Implement shared authentication state.
- [ ] Integrate all microfrontends.
- [ ] Perform application testing.

## 🎯 Future Enhancements

- Backend API integration.
- Persistent shopping cart.
- Authentication and authorization.
- Product and order management.
- Payment gateway integration.
- Deployment of independent microfrontends.

---

**ShopSphere – Building a scalable e-commerce experience with Angular Microfrontends.**
