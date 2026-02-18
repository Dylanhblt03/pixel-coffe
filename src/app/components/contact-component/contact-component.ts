import { Component, inject, signal, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article-service';
import { ContactService } from '../../services/contact-service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-component',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], 
  templateUrl: './contact-component.html',
  styleUrl: './contact-component.scss',
})
export class ContactComponent implements OnInit {
  private articleService = inject(ArticleService);
  private contactService = inject(ContactService);
  private fb = inject(FormBuilder); 

  dataArticle = signal<any>(null);
  isSubmitted = signal<boolean>(false); 

  contactForm: FormGroup = this.fb.group({
    first_name: ['', [Validators.required, Validators.minLength(3)]],
    last_name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]], 
    company: [''], 
    message: ['', [Validators.required, Validators.minLength(5)]]
  });

  ngOnInit() {
    this.articleService.getArticleById(3).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          let article3 = response.find(a => a.id == 3);
          this.dataArticle.set(article3);
        } else {
          this.dataArticle.set(response);
        }
      },
      error: (error) => console.error('bug bug:', error)
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.contactService.sendForm(this.contactForm.value).subscribe({
        next: (res) => {
          if (!res.error) {
            this.isSubmitted.set(true); 
            this.contactForm.reset(); 
          }
        }
      });
    }
  }
}