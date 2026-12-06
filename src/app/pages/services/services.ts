import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { whatsappLink } from '../../core/site.config';

@Component({
  selector: 'app-services',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="hero bg-night">
      <img class="bg" src="img/tvwall-cabinet-suite.webp" alt="" aria-hidden="true">
      <div class="container hero-copy">
        <p class="eyebrow" style="color:#d6a774">Bongai Living Design Studio</p>
        <h1 class="display">Your room.<br>Reimagined.</h1>
        <p class="lead">From one statement headboard to a complete bedroom and living room — we design it, build it and install it.</p>
        <div class="cta-row" style="margin-top:28px">
          <a class="btn btn-light" routerLink="/contact" [queryParams]="{ topic: 'consultation' }">Book a free consultation</a>
          <a class="link" href="#services">Explore services</a>
        </div>
      </div>
    </section>

    <section class="section" id="services">
      <div class="container">
        <h2 class="headline" reveal>What we do.</h2>
        <div class="svc-grid">
          @for (s of services; track s.title) {
            <article class="svc card" reveal [revealDelay]="($index % 3) * 100">
              <img [src]="s.image" [alt]="s.title" loading="lazy">
              <div class="svc-body">
                <h3>{{ s.title }}</h3>
                <p class="muted">{{ s.text }}</p>
                <ul>
                  @for (b of s.bullets; track b) { <li>{{ b }}</li> }
                </ul>
                <a class="link" [routerLink]="s.link" [queryParams]="s.query">{{ s.cta }}</a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section bg-mist" id="process">
      <div class="container">
        <p class="eyebrow center" reveal>The process</p>
        <h2 class="headline center" reveal>Simple, from start to finish.</h2>
        <div class="timeline">
          @for (s of steps; track s.title) {
            <div class="tl" reveal [revealDelay]="$index * 100">
              <span class="tl-n">{{ $index + 1 }}</span>
              <div>
                <h3>{{ s.title }}</h3>
                <p class="muted">{{ s.text }}</p>
                <span class="tl-time">{{ s.time }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container split">
        <img src="img/headboard-panel-lights.webp" alt="Upholstered headboard panel with built-in reading lights" loading="lazy" reveal>
        <div reveal [revealDelay]="120">
          <p class="eyebrow">Fabrics & finishes</p>
          <h2 class="headline">Touch before you choose.</h2>
          <p class="lead">Bouclé, plush velvet, linen-look and leather-look — in over 40 colours. We’ll bring swatches to your home, or post them to you free.</p>
          <div class="cta-row" style="margin-top:24px">
            <a class="btn btn-primary" routerLink="/contact" [queryParams]="{ topic: 'swatches' }">Request swatches</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-mist" id="faq">
      <div class="container-narrow">
        <h2 class="headline" reveal>Questions? Answers.</h2>
        <div class="faq" reveal>
          @for (f of faqs; track f.q; let i = $index) {
            <div class="qa" [class.open]="openFaq() === i">
              <button type="button" (click)="openFaq.set(openFaq() === i ? -1 : i)" [attr.aria-expanded]="openFaq() === i">
                <span>{{ f.q }}</span><span class="pm" aria-hidden="true"></span>
              </button>
              <div class="a"><div><p>{{ f.a }}</p></div></div>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section center">
      <div class="container-narrow" reveal>
        <h2 class="headline">Send us your room.</h2>
        <p class="lead">A photo and rough measurements is all we need to start. We reply within one working day.</p>
        <div class="cta-row center" style="margin-top:28px">
          <a class="btn btn-primary" [href]="wa" target="_blank" rel="noopener">Send on WhatsApp</a>
          <a class="btn btn-ghost" routerLink="/contact">Use the quote form</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero { position: relative; overflow: hidden; min-height: min(84vh, 760px); display: flex; align-items: center; }
    .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .45; animation: zoom 20s ease-out both; }
    @keyframes zoom { from { transform: scale(1.15); } }
    .hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,.85) 10%, rgba(0,0,0,.2)); }
    .hero-copy { position: relative; z-index: 1; padding-block: 96px; }
    .hero .lead { max-width: 560px; color: #d2d2d7; }

    .svc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 40px; }
    .svc img { aspect-ratio: 16 / 11; object-fit: cover; width: 100%; }
    .svc-body { padding: 24px 26px 28px; }
    .svc h3 { margin: 0 0 6px; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
    .svc p { margin: 0; font-size: 16px; }
    .svc ul { margin: 16px 0 18px; padding-left: 18px; color: var(--ink-2); font-size: 15px; }
    .svc li { margin: 4px 0; }
    .svc li::marker { color: var(--accent); }

    .timeline { max-width: 760px; margin: 56px auto 0; display: grid; gap: 14px; }
    .tl { display: flex; gap: 22px; background: #fff; border-radius: var(--radius-lg); padding: 26px 28px; box-shadow: var(--shadow); }
    .tl-n { flex: none; width: 44px; height: 44px; border-radius: 50%; background: var(--ink); color: #fff; display: grid; place-items: center; font-weight: 600; }
    .tl h3 { margin: 0; font-size: 21px; font-weight: 600; }
    .tl p { margin: 4px 0 8px; font-size: 16px; }
    .tl-time { font-size: 13px; font-weight: 600; color: var(--accent); }

    .split { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5vw, 72px); align-items: center; }
    .split img { border-radius: var(--radius-lg); aspect-ratio: 4 / 4.6; object-fit: cover; width: 100%; }

    .faq { margin-top: 32px; border-top: 1px solid var(--line); }
    .qa { border-bottom: 1px solid var(--line); }
    .qa button { width: 100%; background: none; border: 0; padding: 22px 0; display: flex; justify-content: space-between; gap: 16px; text-align: left; font-size: 19px; font-weight: 600; letter-spacing: -.02em; }
    .pm { position: relative; width: 16px; height: 16px; flex: none; margin-top: 5px; }
    .pm::before, .pm::after { content: ""; position: absolute; left: 0; top: 7px; width: 16px; height: 2px; background: currentColor; border-radius: 2px; transition: transform .3s var(--ease); }
    .pm::after { transform: rotate(90deg); }
    .open .pm::after { transform: rotate(0); }
    .a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s var(--ease); }
    .a > div { overflow: hidden; }
    .open .a { grid-template-rows: 1fr; }
    .a p { margin: 0 0 22px; color: var(--ink-2); }

    @media (max-width: 1068px) { .svc-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 734px) {
      .svc-grid, .split { grid-template-columns: 1fr; }
      .tl { flex-direction: column; gap: 14px; }
    }
  `,
})
export class Services {
  readonly openFaq = signal(0);
  readonly wa = whatsappLink('Hi Bongai Living, here is a photo of my room — I would like a quote.');

  readonly services = [
    {
      title: 'Custom beds', image: 'img/bed-taupe-channel.webp', link: '/store', query: { c: 'beds' }, cta: 'Shop beds',
      text: 'Upholstered beds built to any size, in any fabric.',
      bullets: ['Single to super-king and custom', 'Ottoman storage bases', 'Matching benches & pedestals'],
    },
    {
      title: 'Headboards & feature walls', image: 'img/headboard-chevron-wall.webp', link: '/store', query: { c: 'headboards' }, cta: 'Shop headboards',
      text: 'From a simple headboard to a floor-to-ceiling panelled wall.',
      bullets: ['Chevron, channel & panel styles', 'Integrated lights & USB', 'Wall-mounted by our team'],
    },
    {
      title: 'Media & TV walls', image: 'img/tvwall-herringbone.webp', link: '/store', query: { c: 'media-walls' }, cta: 'See media walls',
      text: 'Slatted, marble and gallery walls with hidden cabling and LED.',
      bullets: ['Free on-site measure', 'Floating consoles & storage', 'Concealed wiring & lighting'],
    },
    {
      title: 'Kids’ rooms', image: 'img/bed-kids-pink-arch.webp', link: '/store', query: { c: 'kids' }, cta: 'Shop kids',
      text: 'Playful, safe beds that grow with your children.',
      bullets: ['Pastel & bold palettes', 'Twin and shared headboards', 'Wipe-clean fabrics'],
    },
    {
      title: 'Sofas & lounges', image: 'img/sofa-corner-cream.webp', link: '/store', query: { c: 'sofas' }, cta: 'Shop sofas',
      text: 'Channel-tufted sofas, corners and chaises made to fit.',
      bullets: ['2-seater to full corner', 'Left or right chaise', 'Bouclé & velvet'],
    },
    {
      title: 'Full room design', image: 'img/bed-suite-bench.webp', link: '/contact', query: { topic: 'consultation' }, cta: 'Book a consultation',
      text: 'We plan the whole room — layout, colours, furniture and lighting.',
      bullets: ['Mood boards & 3D concepts', 'One fixed quote', 'Installed in a day'],
    },
  ];

  readonly steps = [
    { title: 'Free consultation', text: 'Visit us, invite us home, or send photos on WhatsApp. We listen to how you live and what you love.', time: 'Day 1' },
    { title: 'Design & quote', text: 'You receive a concept with sizes, fabric options and one clear, fixed price.', time: 'Within 48 hours' },
    { title: 'Deposit & build', text: 'A deposit secures your slot. Our craftsmen frame, upholster and finish every piece by hand.', time: '10–20 working days' },
    { title: 'Delivery & install', text: 'We deliver, assemble and mount, then clear away every bit of packaging.', time: 'One visit' },
  ];

  readonly faqs = [
    { q: 'How long does a custom bed take?', a: 'Most beds and headboards are ready in 10–14 working days after your deposit. Media walls take 3–5 weeks including the on-site measure.' },
    { q: 'Do you deliver and install?', a: 'Yes. Our own team delivers, assembles and wall-mounts. Delivery fees depend on distance and are confirmed with your quote.' },
    { q: 'Can I use my own fabric?', a: 'Absolutely — bring us your fabric and we’ll confirm how many metres we need. Customer-supplied fabric is upholstered at a reduced rate.' },
    { q: 'How do payments work?', a: 'We take a deposit to start production and the balance on delivery. Payment is arranged directly with our team after your quote is confirmed.' },
    { q: 'Do you sell mattresses?', a: 'Our beds are built to fit standard mattress sizes. We can recommend and supply a mattress with your order on request.' },
    { q: 'Can you copy a design I saw online?', a: 'Send us the picture. We’ll advise on how to make it in your size and fabric, and quote you the same day.' },
  ];
}
