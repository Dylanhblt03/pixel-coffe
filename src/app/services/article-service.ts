import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly baseUrl = 'http://localhost:8080/';
  
  private http = inject(HttpClient);

  getArticleById(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}article.php?id=${id}`);
  }
}