import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private subjectUrl = 'https://openlibrary.org/subjects/computers.json';
  private worksUrl = 'https://openlibrary.org/works';

  constructor(private http: HttpClient) {}

  // 🔹 1. Récupérer tous les livres d'informatique
  getBooks(): Observable<any> {
    return this.http.get<any>(this.subjectUrl);
  }

  // 🔹 2. Récupérer un livre par son identifiant
  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.worksUrl}/${id}.json`);
  }

  // 🔹 3. Recherche par titre
  searchByTitle(title: string): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org/search.json?title=${title}`
    );
  }

  // 🔹 4. Recherche par année d’édition
  searchByYear(year: number): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org/search.json?first_publish_year=${year}`
    );
  }
}
