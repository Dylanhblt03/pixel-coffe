import { Component, signal } from '@angular/core';
import { AuthService } from './services/auth-service';
import { MenuLiensComponent } from './components/menu-liens-component/menu-liens-component';
import { HeaderComponent } from './components/header-component/header-component';
import { NotreConceptComponent } from './components/notre-concept-component/notre-concept-component';
import { CarteComponent } from './components/carte-component/carte-component';
import { ContactComponent } from './components/contact-component/contact-component';
import { FooterComponent } from './components/footer-component/footer-component';
import { AvisComponent } from './components/avis-component/avis-component';

@Component({
  selector: 'app-root',
  imports: [MenuLiensComponent, HeaderComponent, NotreConceptComponent, CarteComponent, ContactComponent, FooterComponent, AvisComponent],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('pixel-coffee');

  constructor(private authService: AuthService) {
    this.authService.fetchJwtToken().subscribe({
      next: () => {},
      error: (err) => {
        console.error('Impossible de récupérer le JWT');
        console.log(err);
      },
    });
  }
}
