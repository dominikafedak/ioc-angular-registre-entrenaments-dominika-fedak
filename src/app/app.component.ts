import { Component, signal, inject } from '@angular/core';
import {
  RouterOutlet,
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { DatePipe } from '@angular/common';
import { filter } from 'rxjs';

//import { AuthService } from './services/auth.service';

interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly title = signal('ioc-angular-registre-entrenaments-dominika-fedak');
  public nomApp = 'EntrenaLog';

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // readonly auth = inject(AuthService);

  readonly molles = signal<Molla[]>([]);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.molles.set(this.construeixMolles()));
  }

  /** Recorre la ruta activa i recull els breadcrumb de cada nivell */
  private construeixMolles(): Molla[] {
    const molles: Molla[] = [{ etiqueta: 'Inici', url: '/' }];
    let url = '';
    let actual = this.route.root;

    while (actual.firstChild) {
      actual = actual.firstChild;
      const segments = actual.snapshot.url.map((s) => s.path).join('/');
      if (segments) {
        url += `/${segments}`;
      }
      const etiqueta = actual.snapshot.data['breadcrumb'];
      if (etiqueta && molles[molles.length - 1].etiqueta !== etiqueta) {
        molles.push({ etiqueta, url });
      }
    }
    return molles;
  }
}
