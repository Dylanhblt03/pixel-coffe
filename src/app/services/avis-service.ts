import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AvisService {
  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/reviews.php'; 

  getAvis(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }
}