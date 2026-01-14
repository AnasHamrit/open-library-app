import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { BookService } from './services/book.service';
import { HeadBarComponent } from './components/head-bar/head-bar';
import { SearchBar } from './components/search-bar/search-bar';
import { BookListComponent } from './components/book-list/book-list';
import { BookDetailsComponent } from './components/book-details/book-details';

;


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule, HeadBarComponent, SearchBar,BookListComponent,BookDetailsComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  protected readonly title = signal('open-library-app');

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    // Récupère tous les livres au démarrage
    this.bookService.getBooks().subscribe(data => {
      console.log('Tous les livres :', data);
    });
  }

  // 🔹 Méthode appelée depuis search-bar pour rechercher par titre
  onSearchByTitle(title: string) {
    this.bookService.searchByTitle(title).subscribe(data => {
      console.log('Résultats par titre :', data);
    });
  }

  // 🔹 Méthode appelée depuis search-bar pour rechercher par année
  onSearchByYear(year: number) {
    this.bookService.searchByYear(year).subscribe(data => {
      console.log('Résultats par année :', data);
    });
  }
}
