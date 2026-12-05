import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header>
      <a routerLink="/" aria-label="NOVA Store, inicio">
        <img src="logo.png" alt="NOVA Store" width="128" height="40">
      </a>
      <ng-content />
    </header>
  `,
  styles: `
    :host { position: sticky; top: 0; z-index: 20; display: block; }
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 32px; padding: 12px var(--gutter); background: var(--white); border-bottom: 1px solid var(--line); box-shadow: 0 6px 16px -14px color-mix(in srgb, var(--primary) 45%, transparent); }
    a { display: inline-flex; }
    img { height: 40px; width: auto; }
  `,
})
export class Header {}
