import { Component, inject, signal, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article-service'; 

@Component({
  selector: 'app-notre-concept-component',
  standalone: true, 
  imports: [],
  templateUrl: './notre-concept-component.html',
  styleUrl: './notre-concept-component.scss',
})
export class NotreConceptComponent implements OnInit {
  private articleService = inject(ArticleService);

  dataArticle = signal<any>(null);

ngOnInit() {
    this.articleService.getArticleById(2).subscribe({
      next: (response) => {
        this.dataArticle.set(response); 
      },
      error: (err) => console.error('bug bug', err)
    });
  }
}