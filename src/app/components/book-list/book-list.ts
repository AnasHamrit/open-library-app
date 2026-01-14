import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnInit {
  booksList: any[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.bookService.getBooks().subscribe((data) => {
      this.booksList = data.works;
    });
  }

  getCoverUrl(cover_id: number): string {
    return `https://covers.openlibrary.org/b/id/${cover_id}-M.jpg`;
  }

  getBookId(bookKey: string): string {
    return bookKey.replace('/works/', '');
  }
}


