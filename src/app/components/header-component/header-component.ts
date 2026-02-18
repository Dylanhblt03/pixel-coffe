import { Component, inject, signal, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article-service';

@Component({
  selector: 'app-header-component',
  standalone: true,
  imports: [],
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss',
})
export class HeaderComponent implements OnInit {
  private articleService = inject(ArticleService);

  article = signal<any>(null);

  ngOnInit() {
this.articleService.getArticleById(1).subscribe({
    next: (response: any) => {
      let data = Array.isArray(response) ? response.find((a: any) => a.id == 1) : response;
      this.article.set(data);
    },
    error: (err) => console.error('bug bug:', err)
  });
  }
}