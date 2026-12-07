import { Component, computed, effect, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GALLERY, GalleryItem } from '../../core/catalog';

type Tag = 'All' | GalleryItem['tag'];

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    <section class="container head">
      <p class="eyebrow">Our work</p>
      <h1 class="headline">Made by Bongai Living.</h1>
      <p class="lead">Real rooms, real clients — every piece designed, built and installed by our team.</p>
      <div class="chips" role="tablist" aria-label="Filter gallery">
        @for (t of tags; track t) {
          <button type="button" role="tab" class="chip" [class.active]="tag() === t" [attr.aria-selected]="tag() === t" (click)="tag.set(t)">{{ t }}</button>
        }
      </div>
    </section>

    <section class="container masonry">
      @for (g of items(); track g.src) {
        <button type="button" class="tile" (click)="open.set($index)" [attr.aria-label]="'Open ' + g.caption">
          <img [src]="g.src" [alt]="g.caption" loading="lazy">
          <span class="cap"><small>{{ g.tag }}</small>{{ g.caption }}</span>
        </button>
      }
    </section>

    <section class="section center bg-mist">
      <div class="container-narrow">
        <h2 class="headline">Love something you see?</h2>
        <p class="lead">Tell us which piece, and we’ll make one for your room.</p>
        <div class="cta-row center" style="margin-top:24px"><a class="btn btn-primary" routerLink="/contact">Get a quote</a></div>
      </div>
    </section>

    @if (current(); as c) {
      <div class="lightbox" role="dialog" aria-modal="true" [attr.aria-label]="c.caption" (click)="open.set(-1)">
        <button class="close" type="button" aria-label="Close" (click)="open.set(-1)">×</button>
        <button class="nav prev" type="button" aria-label="Previous" (click)="$event.stopPropagation(); step(-1)">‹</button>
        <figure (click)="$event.stopPropagation()">
          <img [src]="c.src" [alt]="c.caption">
          <figcaption>{{ c.caption }} <span>{{ open() + 1 }} / {{ items().length }}</span></figcaption>
        </figure>
        <button class="nav next" type="button" aria-label="Next" (click)="$event.stopPropagation(); step(1)">›</button>
      </div>
    }
  `,
  styles: `
    .head { padding-top: clamp(48px, 7vw, 88px); padding-bottom: 32px; }
    .head .chips { margin-top: 28px; }
    .masonry { columns: 3 300px; column-gap: 16px; padding-bottom: 96px; }
    .tile {
      display: block; width: 100%; margin: 0 0 16px; padding: 0; border: 0; background: var(--mist);
      border-radius: var(--radius); overflow: hidden; position: relative; break-inside: avoid; cursor: zoom-in;
      animation: fadeUp .6s var(--ease) both;
    }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } }
    .tile img { width: 100%; height: auto; transition: transform .8s var(--ease); }
    .tile:hover img { transform: scale(1.05); }
    .cap {
      position: absolute; left: 0; right: 0; bottom: 0; padding: 40px 18px 16px; text-align: left; color: #fff;
      background: linear-gradient(transparent, rgba(0,0,0,.65)); font-size: 15px; font-weight: 500;
      opacity: 0; transform: translateY(8px); transition: all .35s var(--ease);
    }
    .cap small { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; opacity: .8; }
    .tile:hover .cap, .tile:focus-visible .cap { opacity: 1; transform: none; }

    .lightbox {
      position: fixed; inset: 0; z-index: 200; background: rgba(0, 0, 0, .92); display: flex; align-items: center; justify-content: center;
      animation: fade .25s ease;
    }
    @keyframes fade { from { opacity: 0; } }
    figure { margin: 0; max-width: min(1100px, 88vw); }
    figure img { max-height: 82vh; width: auto; margin: auto; border-radius: 12px; }
    figcaption { color: #f5f5f7; text-align: center; margin-top: 14px; font-size: 15px; }
    figcaption span { color: #86868b; margin-left: 10px; }
    .close, .nav { position: absolute; background: rgba(255,255,255,.12); color: #fff; border: 0; border-radius: 50%; width: 48px; height: 48px; font-size: 30px; line-height: 1; display: grid; place-items: center; padding-bottom: 4px; }
    .close:hover, .nav:hover { background: rgba(255,255,255,.25); }
    .close { top: 20px; right: 20px; }
    .prev { left: 20px; } .next { right: 20px; }
    @media (hover: none) { .cap { opacity: 1; transform: none; padding: 28px 10px 8px; font-size: 12px; } .cap small { font-size: 9.5px; } }
    @media (max-width: 600px) {
      .masonry { columns: 2; column-gap: 8px; padding-bottom: 48px; }
      .tile { margin-bottom: 8px; border-radius: 12px; }
      .nav { top: auto; bottom: calc(24px + env(safe-area-inset-bottom)); }
      .close { top: 12px; right: 12px; }
      figure { max-width: 100vw; }
      figure img { border-radius: 0; max-height: 70vh; }
    }
  `,
})
export class Gallery {
  readonly tags: Tag[] = ['All', 'Bedrooms', 'Kids', 'Living', 'Workshop'];
  readonly tag = signal<Tag>('All');
  readonly open = signal(-1);
  readonly items = computed(() => (this.tag() === 'All' ? GALLERY : GALLERY.filter((g) => g.tag === this.tag())));
  readonly current = computed(() => this.items()[this.open()]);

  constructor() {
    effect(() => {
      document.body.style.overflow = this.open() >= 0 ? 'hidden' : '';
    });
  }

  step(d: number): void {
    const n = this.items().length;
    this.open.update((i) => (i + d + n) % n);
  }

  onKey(e: KeyboardEvent): void {
    if (this.open() < 0) return;
    if (e.key === 'Escape') this.open.set(-1);
    if (e.key === 'ArrowRight') this.step(1);
    if (e.key === 'ArrowLeft') this.step(-1);
  }
}
