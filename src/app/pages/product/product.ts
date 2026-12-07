import { Component, computed, effect, inject, input, linkedSignal, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Option, PRODUCTS, categoryName, findProduct, fromPrice } from '../../core/catalog';
import { CartService } from '../../core/cart.service';
import { whatsappLink } from '../../core/site.config';
import { RandPipe, formatRand } from '../../shared/rand.pipe';
import { ProductCard } from '../../shared/product-card';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-product',
  imports: [RouterLink, RandPipe, ProductCard, RevealDirective],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductPage {
  readonly slug = input.required<string>();
  private readonly cart = inject(CartService);
  private readonly titleSvc = inject(Title);

  readonly product = computed(() => findProduct(this.slug()));
  readonly category = computed(() => {
    const p = this.product();
    return p ? categoryName(p.category) : '';
  });
  readonly from = computed(() => {
    const p = this.product();
    return p ? fromPrice(p) : 0;
  });

  /* configuration — resets whenever the product changes */
  readonly imageIndex = linkedSignal({ source: this.slug, computation: () => 0 });
  readonly sizeId = linkedSignal<string, string | null>({ source: this.slug, computation: () => null });
  readonly finishId = linkedSignal<string, string | null>({ source: this.slug, computation: () => null });
  readonly addonIds = linkedSignal<string, string[]>({ source: this.slug, computation: () => [] });
  readonly added = linkedSignal({ source: this.slug, computation: () => false });
  readonly qty = signal(1);
  readonly sizeLabel = (s: Option) => s.label;

  readonly size = computed(() => this.product()?.sizes.find((s) => s.id === this.sizeId()));
  readonly finish = computed(() => this.product()?.finishes.find((f) => f.id === this.finishId()));
  readonly addons = computed(() => this.product()?.addons.filter((a) => this.addonIds().includes(a.id)) ?? []);

  /** Customer-entered measurements (cm) when "Custom size" is chosen. */
  readonly dimA = linkedSignal<string, number | null>({ source: this.slug, computation: () => null });
  readonly dimB = linkedSignal<string, number | null>({ source: this.slug, computation: () => null });
  readonly isCustom = computed(() => this.sizeId() === 'custom');
  readonly dimsValid = computed(() => {
    const ok = (n: number | null) => n != null && n >= 30 && n <= 1000;
    return !this.isCustom() || (ok(this.dimA()) && ok(this.dimB()));
  });
  /** Size as shown in the summary, bag and WhatsApp message. */
  readonly sizeText = computed(() => {
    const s = this.size();
    if (!s) return '';
    if (!this.isCustom()) return s.label;
    return this.dimsValid() && this.dimA() ? `Custom ${this.dimA()} × ${this.dimB()} cm` : 'Custom size';
  });

  readonly ready = computed(() => !!this.size() && !!this.finish() && this.dimsValid());
  readonly total = computed(() => {
    const p = this.product();
    if (!p) return 0;
    return p.basePrice + (this.size()?.delta ?? 0) + this.addons().reduce((s, a) => s + a.delta, 0);
  });

  readonly related = computed(() => {
    const p = this.product();
    if (!p) return [];
    const same = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug);
    const others = PRODUCTS.filter((x) => x.category !== p.category);
    return [...same, ...others].slice(0, 3);
  });

  readonly waLink = computed(() => {
    const p = this.product();
    if (!p) return '';
    const parts = [`Hi Bongai Living, I'm interested in the ${p.name}`];
    if (this.size()) parts.push(`size: ${this.sizeText()}`);
    if (this.finish()) parts.push(`finish: ${this.finish()!.name}`);
    if (this.addons().length) parts.push(`extras: ${this.addons().map((a) => a.label).join(', ')}`);
    return whatsappLink(parts.join(' — ') + `. Estimated ${formatRand(this.total())}.`);
  });

  constructor() {
    effect(() => {
      const p = this.product();
      this.titleSvc.setTitle(p ? `Buy ${p.name} — Bongai Living` : 'Not found — Bongai Living');
    });
  }

  /** Which part of the configuration still needs attention (drives the phone buy bar). */
  readonly nextStep = computed<'size' | 'dims' | 'finish' | null>(() => {
    if (!this.size()) return 'size';
    if (!this.dimsValid()) return 'dims';
    if (!this.finish()) return 'finish';
    return null;
  });
  readonly nextStepLabel = computed(() =>
    ({ size: 'Step 1 of 2 · Size', dims: 'Step 1 of 2 · Measurements', finish: 'Step 2 of 2 · Colour' } as const)[this.nextStep() ?? 'size'],
  );
  readonly nextStepButton = computed(() =>
    ({ size: 'Choose size', dims: 'Add measurements', finish: 'Choose colour' } as const)[this.nextStep() ?? 'size'],
  );

  goToNextStep(): void {
    const id = { size: 'step-size', dims: 'dim-a', finish: 'step-finish' }[this.nextStep() ?? 'size'];
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el instanceof HTMLInputElement) setTimeout(() => el.focus({ preventScroll: true }), 400);
  }

  delta(n: number): string {
    if (n === 0) return '';
    return n > 0 ? `+ ${formatRand(n)}` : `− ${formatRand(-n)}`;
  }

  toggleAddon(id: string): void {
    this.addonIds.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
    this.added.set(false);
  }

  pickSize(id: string): void {
    this.sizeId.set(id);
    this.added.set(false);
  }

  setDim(which: 'a' | 'b', value: string): void {
    const n = value === '' ? null : Math.round(Number(value));
    (which === 'a' ? this.dimA : this.dimB).set(Number.isFinite(n) ? n : null);
    this.added.set(false);
  }

  pickFinish(id: string): void {
    this.finishId.set(id);
    this.added.set(false);
  }

  step(dir: number): void {
    const n = this.product()?.images.length ?? 1;
    this.imageIndex.update((i) => (i + dir + n) % n);
  }

  addToBag(): void {
    const p = this.product();
    if (!p || !this.ready()) return;
    this.cart.add(
      {
        slug: p.slug,
        name: p.name,
        image: p.images[0],
        size: this.sizeText(),
        finish: this.finish()!.name,
        addons: this.addons().map((a) => a.label),
        unitPrice: this.total(),
      },
      this.qty(),
    );
    this.added.set(true);
  }
}
