import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetailsComponent implements OnInit {

  bookId!: string;  // id du livre
  book: any;        // contiendra les détails du livre

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // récupérer l'id du livre depuis l'URL
    this.bookId = this.route.snapshot.paramMap.get('id')!;

    // récupérer les détails du livre
    this.bookService.getBookById(this.bookId).subscribe(data => {
      this.book = data;
      console.log('Détails du livre :', this.book);
    });
  }

  getCoverUrl(cover_id: number): string {
    return `https://covers.openlibrary.org/b/id/${cover_id}-M.jpg`;
  }
}

