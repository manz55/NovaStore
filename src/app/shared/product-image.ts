import { Component, computed, input, linkedSignal } from '@angular/core';
import { LucideImageOff } from '@lucide/angular';

@Component({
  selector: 'app-product-image',
  imports: [LucideImageOff],
  template: `
    @if (source(); as src) {
      <img [src]="src" [alt]="alt()" [attr.loading]="eager() ? 'eager' : 'lazy'" decoding="async" width="400" height="400" (error)="next()">
    } @else {
      <span class="fallback">
        <svg lucideImageOff [size]="28" [strokeWidth]="1.5" aria-hidden="true"></svg>
        <span>Imagen no disponible</span>
      </span>
    }
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; }
    img { width: 100%; height: 100%; object-fit: contain; padding: 16px; }
    .fallback { display: grid; place-content: center; justify-items: center; gap: 8px; height: 100%; color: var(--primary); font-size: .8rem; }
  `,
})
export class ProductImage {
  readonly sources = input.required<(string | undefined)[]>();
  readonly alt = input('');
  readonly eager = input(false);

  private readonly candidates = computed(() => this.sources().filter((src): src is string => !!src));
  private readonly attempt = linkedSignal({ source: () => this.candidates().join('|'), computation: () => 0 });
  protected readonly source = computed(() => this.candidates()[this.attempt()]);

  protected next(): void {
    this.attempt.update(value => value + 1);
  }
}
