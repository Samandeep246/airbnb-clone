import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ListingCard } from '../listing-card/listing-card';
import { Listing, ListingModel } from '../services/listing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, switchMap, startWith } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [ListingCard, ReactiveFormsModule, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  searchControl = new FormControl('');

  // 📘 Observable directly — no manual subscribe needed!
  filteredListings$!: Observable<ListingModel[]>;

  constructor(
    private listingService: Listing,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.filteredListings$ = this.searchControl.valueChanges.pipe(

      // 📘 startWith('') = emit empty string immediately on load
      // without this, nothing shows until user types
      startWith(''),

      debounceTime(300),

      // 📘 switchMap = for each search term → call service
      // if user types again → cancels previous, starts new
      switchMap(term =>
        this.listingService.getListings().pipe(
          switchMap(listings => {
            const filtered = !term
              ? listings
              : listings.filter(l =>
                  l.title.toLowerCase().includes(term!.toLowerCase()) ||
                  l.location.toLowerCase().includes(term!.toLowerCase())
                );
            return of(filtered);
          })
        )
      )
    );
  }

  onCardClicked(id: number): void {
    this.router.navigate(['/listing', id]);
  }
  goToAddListing(): void {
  this.router.navigate(['/add-listing']);
}
}