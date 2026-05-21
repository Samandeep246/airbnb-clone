import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Listing, ListingModel } from '../services/listing';
import { Observable, map } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-listing-detail',
  imports: [AsyncPipe],  // 📘 must import AsyncPipe to use | async
  templateUrl: './listing-detail.html',
  styleUrl: './listing-detail.css'
})
export class ListingDetail implements OnInit {

  // 📘 Observable directly — no manual subscribe, no ChangeDetectorRef needed!
  listing$!: Observable<ListingModel | undefined>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private listingService: Listing
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 📘 map() transforms the array into a single listing
    // like LINQ: listings.FirstOrDefault(x => x.id == id)
    this.listing$ = this.listingService.getListings().pipe(
      map(listings => listings[id])
    );
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}