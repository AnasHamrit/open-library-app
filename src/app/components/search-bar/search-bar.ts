import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule], // <-- important pour ngModel
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBar {
  @Output() searchTitle = new EventEmitter<string>();
  @Output() searchYear = new EventEmitter<number>();

  title: string = '';
  year!: number;

  onSearchTitle(): void {
    this.searchTitle.emit(this.title);
  }

  onSearchYear(): void {
    this.searchYear.emit(this.year);
  }
}
