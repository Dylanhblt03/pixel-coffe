import { Component, OnInit, inject, signal, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef } from '@angular/core';
import { AvisService } from '../../services/avis-service';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-avis-component',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './avis-component.html',
  styleUrl: './avis-component.scss',
})
export class AvisComponent implements OnInit {
  private avisService = inject(AvisService);
  avisList = signal<any[]>([]);

  @ViewChild('monSlider') monSlider!: ElementRef;

  ngOnInit() {
    this.avisService.getAvis().subscribe({
      next: (data) => {
        this.avisList.set(Array.isArray(data) ? data : []);
      },
      error: (err) => console.error(err)
    });
  }

  slideNext() {
    this.monSlider.nativeElement.swiper.slideNext();
  }

  slidePrev() {
    this.monSlider.nativeElement.swiper.slidePrev();
  }
}