import { Component, inject, signal, OnInit } from '@angular/core';
import { ProduitService } from '../../services/produit-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carte-component',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './carte-component.html',
  styleUrl: './carte-component.scss',
})
export class CarteComponent implements OnInit {
  private produitService = inject(ProduitService);

  produits = signal<any[]>([]);

  ngOnInit() {
    this.produitService.getProducts().subscribe({
      next: (data) => {
        this.produits.set(data);
      },
      error: (err) => console.error('bug bug:', err)
    });
  }
}