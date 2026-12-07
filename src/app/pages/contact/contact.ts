import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SITE, whatsappLink } from '../../core/site.config';

const TOPICS: Record<string, string> = {
  consultation: 'Free design consultation',
  custom: 'Custom piece / quote',
  swatches: 'Fabric swatches',
  'media-wall': 'Media / TV wall',
  order: 'Existing order',
  other: 'Something else',
};

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="container wrap">
      <div class="intro">
        <p class="eyebrow">Contact & quotes</p>
        <h1 class="headline">Let’s talk about your space.</h1>
        <p class="lead">Tell us what you have in mind. A designer will get back to you within one working day.</p>

        <div class="ways">
          <a class="way" [href]="wa" target="_blank" rel="noopener">
            <span class="ic">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z"/></svg>
            </span>
            <span><strong>WhatsApp</strong><small>Fastest — send photos of your room</small></span>
          </a>
          <a class="way" [href]="'tel:+' + site.whatsapp">
            <span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg></span>
            <span><strong>{{ site.phoneDisplay }}</strong><small>{{ site.hours }}</small></span>
          </a>
          <a class="way" [href]="'mailto:' + site.email">
            <span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 6l9 7 9-7"/></svg></span>
            <span><strong>{{ site.email }}</strong><small>Plans, drawings and inspiration</small></span>
          </a>
          <div class="way">
            <span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg></span>
            <span><strong>Visit the showroom</strong><small>{{ site.address }}</small></span>
          </div>
        </div>
      </div>

      <div class="panel">
        @if (!sent()) {
          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <h2 class="title">Request a quote</h2>
            <div class="row">
              <div class="field">
                <label for="name">Full name</label>
                <input id="name" class="input" formControlName="name" autocomplete="name" [class.invalid]="bad('name')">
                @if (bad('name')) { <span class="error">Please enter your name.</span> }
              </div>
              <div class="field">
                <label for="phone">Phone / WhatsApp</label>
                <input id="phone" class="input" formControlName="phone" type="tel" autocomplete="tel" [class.invalid]="bad('phone')">
                @if (bad('phone')) { <span class="error">Please enter a valid phone number.</span> }
              </div>
            </div>
            <div class="field">
              <label for="email">Email <span class="muted">(optional)</span></label>
              <input id="email" class="input" formControlName="email" type="email" autocomplete="email" [class.invalid]="bad('email')">
              @if (bad('email')) { <span class="error">That email doesn’t look right.</span> }
            </div>
            <div class="field">
              <span class="lbl">I’m interested in</span>
              <div class="chips">
                @for (t of topicKeys; track t) {
                  <button type="button" class="chip" [class.active]="form.value.topic === t" (click)="form.patchValue({ topic: t })">{{ topics[t] }}</button>
                }
              </div>
            </div>
            <div class="field">
              <label for="msg">Tell us about your room</label>
              <textarea id="msg" class="input" formControlName="message" [class.invalid]="bad('message')"
                        placeholder="e.g. Queen bed with a channel headboard in sand velvet, room is 3.6 m wide…"></textarea>
              @if (bad('message')) { <span class="error">A few words help us quote accurately (min. 10 characters).</span> }
            </div>
            <button class="btn btn-accent btn-block" type="submit">Send request</button>
            <p class="fine muted">Your request opens in WhatsApp, ready to send to our team. We never share your details.</p>
          </form>
        } @else {
          <div class="done" role="status">
            <div class="check">✓</div>
            <h2 class="title">Thank you, {{ firstName() }}.</h2>
            <p class="muted">Your request has been prepared in WhatsApp. If it didn’t open, use the button below.</p>
            <div class="cta-row center" style="margin-top:20px">
              <a class="btn btn-primary" [href]="sentLink()" target="_blank" rel="noopener">Open WhatsApp</a>
              <a class="link" routerLink="/store">Keep browsing</a>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .wrap { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(32px, 5vw, 80px); padding-block: clamp(48px, 7vw, 96px); align-items: start; }
    .ways { display: grid; gap: 12px; margin-top: 36px; }
    .way { display: flex; gap: 16px; align-items: center; padding: 16px 18px; border-radius: var(--radius); background: var(--mist); transition: background .2s; }
    a.way:hover { background: #ebebef; }
    .way strong { display: block; font-size: 16px; font-weight: 600; }
    .way small { display: block; color: var(--muted); font-size: 13px; }
    .ic { flex: none; width: 44px; height: 44px; border-radius: 12px; background: #fff; display: grid; place-items: center; color: var(--accent); }
    .ic svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; }

    .panel { background: #fff; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); padding: clamp(24px, 4vw, 40px); position: sticky; top: calc(var(--nav-h) + 24px); }
    form { display: grid; gap: 18px; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .lbl { font-size: 14px; font-weight: 500; color: var(--ink-2); }
    .fine { font-size: 12px; margin: 0; text-align: center; }
    .done { text-align: center; padding: 32px 0; animation: pop .4s var(--ease); }
    @keyframes pop { from { opacity: 0; transform: scale(.95); } }
    .check { width: 64px; height: 64px; border-radius: 50%; margin: 0 auto 18px; background: #e8f5ee; color: var(--ok); display: grid; place-items: center; font-size: 30px; }
    @media (max-width: 900px) { .wrap { grid-template-columns: 1fr; } .panel { position: static; } }
    @media (max-width: 520px) {
      .row { grid-template-columns: 1fr; }
      .wrap { padding-top: 28px; gap: 28px; }
      .ways { grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 24px; }
      .way { flex-direction: column; align-items: flex-start; gap: 10px; padding: 14px; }
      .way strong { font-size: 14px; overflow-wrap: anywhere; }
      .panel { margin-inline: -4px; padding: 22px 18px; box-shadow: var(--shadow); }
    }
  `,
})
export class Contact {
  /** Bound from ?topic= */
  readonly topic = input<string>();
  readonly site = SITE;
  readonly topics = TOPICS;
  readonly topicKeys = Object.keys(TOPICS);
  readonly wa = whatsappLink('Hi Bongai Living, I would like some help with my room.');
  readonly sent = signal(false);
  readonly sentLink = signal('');
  readonly firstName = signal('');

  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d][\d\s()-]{8,}$/)]],
    email: ['', [Validators.email]],
    topic: ['consultation'],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor() {
    effect(() => {
      const t = this.topic();
      if (t && t in TOPICS) this.form.patchValue({ topic: t });
    });
  }

  bad(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const text = [
      `New enquiry — ${TOPICS[v.topic] ?? v.topic}`,
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      v.email ? `Email: ${v.email}` : '',
      '',
      v.message,
    ].filter((l, i) => l !== '' || i === 4).join('\n');
    const link = whatsappLink(text);
    this.sentLink.set(link);
    this.firstName.set(v.name.split(' ')[0]);
    this.sent.set(true);
    window.open(link, '_blank', 'noopener');
  }
}
