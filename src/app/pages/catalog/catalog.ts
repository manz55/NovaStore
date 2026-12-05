import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideSearch, LucideX } from '@lucide/angular';
import { normalize } from '../../core/localize';
import { ProductApi } from '../../core/product-api';
import { Header } from '../../shared/header';
import { ProductImage } from '../../shared/product-image';

const pageSize = 12;

@Component({
  selector: 'app-catalog',
  imports: [CurrencyPipe, DecimalPipe, RouterLink, LucideSearch, LucideX, Header, ProductImage],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
  private readonly router = inject(Router);
  protected readonly catalog = inject(ProductApi).catalog;
  protected readonly skeletons = Array.from({ length: pageSize });

  readonly q = input<string>();
  readonly pagina = input<string>();

  protected readonly query = computed(() => this.q() ?? '');
  protected readonly products = computed(() => {
    const all = this.catalog.hasValue() ? this.catalog.value() : [];
    const term = normalize(this.query());
    if (!term) return all;
    return all.filter(product => [product.title, product.originalTitle].some(name => normalize(name).includes(term)));
  });
  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.products().length / pageSize)));
  protected readonly page = computed(() => Math.min(Math.max(Math.trunc(Number(this.pagina())) || 1, 1), this.pageCount()));
  protected readonly visible = computed(() => this.products().slice((this.page() - 1) * pageSize, this.page() * pageSize));

  protected search(term: string): void {
    this.router.navigate([], { queryParams: { q: term || null, pagina: null }, replaceUrl: true });
  }

  protected goToPage(page: number): void {
    this.router
      .navigate([], { queryParams: { pagina: page > 1 ? page : null }, queryParamsHandling: 'merge' })
      .then(() => window.scrollTo({ top: 0 }));
  }
}
