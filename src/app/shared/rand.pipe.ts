import { Pipe, PipeTransform } from '@angular/core';

const fmt = new Intl.NumberFormat('en-ZA', { maximumFractionDigits: 0 });

/** Formats a number as South African Rand: 8950 → "R8 950". */
export function formatRand(value: number): string {
  const sign = value < 0 ? '−' : '';
  return `${sign}R${fmt.format(Math.abs(value))}`;
}

@Pipe({ name: 'rand' })
export class RandPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return value == null ? '' : formatRand(value);
  }
}
