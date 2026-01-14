import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-head-bar',
  templateUrl: './head-bar.html',
  styleUrls: ['./head-bar.css'],
  standalone: true
})
export class HeadBarComponent {
  @Input() title: string = ''; // le titre est reçu du parent
}

