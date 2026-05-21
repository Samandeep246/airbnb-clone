import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-listing-card',
  imports: [],
  templateUrl: './listing-card.html',
  styleUrl: './listing-card.css',
})
export class ListingCard {
  @Input() title: string = '';
  @Input() location: string = '';
  @Input() price: number = 0;
  @Input() rating: number = 0;
  @Input() image: string = '';
  @Input() id: number = 0;

  // 📘 @Output() = sends event UP to parent
  // Opposite of @Input() which receives data DOWN from parent
  // Like a C# event/delegate
  @Output() cardClicked = new EventEmitter<number>();

  onClick(): void {
    this.cardClicked.emit(this.id);
  }
}