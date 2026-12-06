import { Injectable, computed, effect, signal } from '@angular/core';

export interface CartLine {
  key: string;
  slug: string;
  name: string;
  image: string;
  size: string;
  finish: string;
  addons: string[];
  unitPrice: number;
  qty: number;
}

const STORAGE_KEY = 'bongai-living.bag.v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly lines = signal<CartLine[]>(this.load());
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => this.lines().reduce((s, l) => s + l.unitPrice * l.qty, 0));
  /** Bumped on every add so the nav can animate the bag icon. */
  readonly pulse = signal(0);

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.lines()));
      } catch {
        /* storage unavailable — bag stays in memory */
      }
    });
  }

  add(line: Omit<CartLine, 'key' | 'qty'>, qty = 1): void {
    const key = [line.slug, line.size, line.finish, ...[...line.addons].sort()].join('|');
    this.lines.update((ls) => {
      const existing = ls.find((l) => l.key === key);
      return existing
        ? ls.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        : [...ls, { ...line, key, qty }];
    });
    this.pulse.update((n) => n + 1);
  }

  setQty(key: string, qty: number): void {
    if (qty <= 0) return this.remove(key);
    this.lines.update((ls) => ls.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 20) } : l)));
  }

  remove(key: string): void {
    this.lines.update((ls) => ls.filter((l) => l.key !== key));
  }

  clear(): void {
    this.lines.set([]);
  }

  private load(): CartLine[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
