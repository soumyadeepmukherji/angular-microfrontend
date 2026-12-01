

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
