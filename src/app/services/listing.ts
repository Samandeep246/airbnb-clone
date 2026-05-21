import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface ListingModel {
  title: string;
  location: string;
  price: number;
  rating: number;
  image: string;
}

const DEFAULT_LISTINGS: ListingModel[] = [
  { title: 'Cozy Studio', location: 'New York, USA', price: 120, rating: 4.8, image: 'https://picsum.photos/400/250?random=1' },
  { title: 'Beach House', location: 'Miami, USA', price: 250, rating: 4.9, image: 'https://picsum.photos/400/250?random=2' },
  { title: 'Mountain Cabin', location: 'Denver, USA', price: 180, rating: 4.7, image: 'https://picsum.photos/400/250?random=3' },
  { title: 'City Apartment', location: 'Toronto, Canada', price: 95, rating: 4.6, image: 'https://picsum.photos/400/250?random=4' },
  { title: 'Lake House', location: 'Vancouver, Canada', price: 310, rating: 5.0, image: 'https://picsum.photos/400/250?random=5' },
  { title: 'Desert Villa', location: 'Phoenix, USA', price: 200, rating: 4.5, image: 'https://picsum.photos/400/250?random=6' },
];

@Injectable({
  providedIn: 'root'
})
export class Listing {

  // 📘 BehaviorSubject holds current listings
  // initialized from localStorage if available
  private listingsSubject = new BehaviorSubject<ListingModel[]>(
    this.loadFromStorage()
  );

  // 📘 public Observable — components subscribe to this
  // $ = naming convention for Observables
  listings$ = this.listingsSubject.asObservable();

  // 📘 reads from localStorage on startup
  // if nothing saved → use default listings
  private loadFromStorage(): ListingModel[] {
    const saved = localStorage.getItem('listings');
    return saved ? JSON.parse(saved) : DEFAULT_LISTINGS;
  }

  // 📘 saves to localStorage every time listings change
  private saveToStorage(listings: ListingModel[]): void {
    localStorage.setItem('listings', JSON.stringify(listings));
  }

  getListings(): Observable<ListingModel[]> {
    return this.listings$.pipe(delay(500));
  }

  // 📘 adds new listing to array
  // .getValue() = get current value from BehaviorSubject
  // .next() = push new value into stream → all subscribers update
  addListing(listing: ListingModel): void {
    const current = this.listingsSubject.getValue();
    const updated = [...current, listing];
    this.listingsSubject.next(updated);      // update UI
    this.saveToStorage(updated);             // save to localStorage
  }
}