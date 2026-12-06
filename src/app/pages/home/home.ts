import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { CATEGORIES } from '../../core/catalog';
import { whatsappLink } from '../../core/site.config';

interface Tile {
  eyebrow?: string;
  title: string;
  sub: string;
  image: string;
  learn: string;
  buy?: string;
  dark?: boolean;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, RevealDirective],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly categories = CATEGORIES;
  readonly wa = whatsappLink('Hi Bongai Living, I would like to book a free design consultation.');

  readonly tiles: Tile[] = [
    { eyebrow: 'New', title: 'Petal', sub: 'Sweet dreams, in full bloom.', image: 'img/bed-kids-pastel.webp', learn: '/product/petal', buy: '/product/petal' },
    { title: 'Ripple', sub: 'Channel-tufted, cloud-soft sofas.', image: 'img/sofa-channel-studio.webp', learn: '/product/ripple', buy: '/product/ripple' },
    { eyebrow: 'New', title: 'Halo', sub: 'Floating oak. Soft light.', image: 'img/headboard-floating-oak.webp', learn: '/product/halo', buy: '/product/halo', dark: true },
    { title: 'Vault', sub: 'All the storage. None of the clutter.', image: 'img/bed-ottoman-lift.webp', learn: '/product/vault', buy: '/product/vault' },
    { title: 'Grand Channel', sub: 'Wall to wall. Floor to ceiling.', image: 'img/bed-emerald-channel.webp', learn: '/product/grand-channel', buy: '/product/grand-channel', dark: true },
    { title: 'Coral', sub: 'Scalloped, statement, serene.', image: 'img/bed-blush-scallop.webp', learn: '/product/coral', buy: '/product/coral' },
  ];

  readonly pillars = [
    { icon: 'ruler', title: 'Any size. Any fabric.', text: 'Every piece is built to your measurements, in your choice of bouclé, velvet or leather-look.' },
    { icon: 'hand', title: 'Handmade here.', text: 'Cut, framed, upholstered and stitched by our own craftsmen — never mass-produced.' },
    { icon: 'truck', title: 'Delivered & installed.', text: 'Our team delivers, assembles and mounts — then takes the packaging away.' },
    { icon: 'chat', title: 'Free design advice.', text: 'Send us a photo of your room and we’ll suggest the size, style and colour that fits.' },
  ];

  readonly steps = [
    { n: '01', title: 'Consult', text: 'Share your room, your style and your budget — in store, at home or on WhatsApp.' },
    { n: '02', title: 'Design', text: 'We propose the shape, size and fabric, with a fixed quote. No surprises.' },
    { n: '03', title: 'Craft', text: 'Your piece is framed, upholstered and finished by hand in our workshop.' },
    { n: '04', title: 'Install', text: 'We deliver, assemble and mount — your room, transformed in a day.' },
  ];
}
