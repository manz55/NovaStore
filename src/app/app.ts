import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <router-outlet />
    <footer>
      <strong>NOVA Store</strong>
      <span>Catálogo de productos</span>
    </footer>
  `,
  styles: `
    :host { display: flex; flex-direction: column; min-height: 100dvh; }
    footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 16px; margin-top: auto; padding: 18px var(--gutter); background: var(--primary); color: var(--white); font-size: .85rem; }
    strong { font-family: var(--display); }
    span { opacity: .85; }
  `,
})
export class App {}
