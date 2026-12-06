import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home), title: 'Bongai Living — Sleep, sculpted.' },
  { path: 'store', loadComponent: () => import('./pages/store/store').then((m) => m.Store), title: 'Store — Bongai Living' },
  { path: 'product/:slug', loadComponent: () => import('./pages/product/product').then((m) => m.ProductPage) },
  { path: 'services', loadComponent: () => import('./pages/services/services').then((m) => m.Services), title: 'Design Services — Bongai Living' },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then((m) => m.Gallery), title: 'Our Work — Bongai Living' },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact), title: 'Contact & Quotes — Bongai Living' },
  { path: 'bag', loadComponent: () => import('./pages/bag/bag').then((m) => m.Bag), title: 'Your Bag — Bongai Living' },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound), title: 'Not found — Bongai Living' },
];
