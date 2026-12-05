import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductApi } from '../../core/product-api';
import { Header } from '../../shared/header';
import { ProductImage } from '../../shared/product-image';

const lowStockLimit = 10;

@Component({
  selector: 'app-detail',
  imports: [CurrencyPipe, DecimalPipe, RouterLink, Header, ProductImage],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  readonly id = input.required<string>();

  protected readonly product = inject(ProductApi).productResource(() => this.id());
  protected readonly selectedImage = linkedSignal(() =>
    this.product.hasValue() ? (this.product.value().images[0] ?? this.product.value().thumbnail) : '',
  );
  protected readonly originalPrice = computed(() => {
    if (!this.product.hasValue()) return 0;
    const { price, discountPercentage } = this.product.value();
    return price / (1 - discountPercentage / 100);
  });
  protected readonly availability = computed(() => {
    const stock = this.product.hasValue() ? this.product.value().stock : 0;
    if (stock <= 0) return { label: 'Agotado', low: true };
    const units = stock === 1 ? '1 unidad' : `${stock} unidades`;
    return stock <= lowStockLimit
      ? { label: `Pocas unidades: ${units}`, low: true }
      : { label: `Disponible: ${units}`, low: false };
  });

  protected goBack(event: MouseEvent): void {
    const navigationId = (history.state as { navigationId?: number } | null)?.navigationId ?? 1;
    if (navigationId > 1 && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      history.back();
    }
  }
}
