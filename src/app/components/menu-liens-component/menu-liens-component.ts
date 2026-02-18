import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-liens-component',
  standalone: true,
  imports: [], 
  templateUrl: './menu-liens-component.html',
  styleUrl: './menu-liens-component.scss'
})
export class MenuLiensComponent {
  navLinks = [
    { label: 'À propos', path: '#concept' },
    { label: 'La carte', path: '#carte' },
    { label: 'Contact', path: '#contact' }
  ];
}