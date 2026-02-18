import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/contact.php';

  sendForm(data: any): Observable<any> {
    let formData = new FormData();
    
    formData.append('first_name', data.first_name);
    formData.append('last_name', data.last_name);
    formData.append('email', data.email);
    formData.append('company', data.company || ''); 
    formData.append('message', data.message);

    return this.http.post<any>(this.url, formData);
  }
}