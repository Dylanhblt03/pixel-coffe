import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConceptService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/article.php';

  getConcept(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}?id=${id}`);
  }
}