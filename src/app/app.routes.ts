import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ListingDetail } from './listing-detail/listing-detail';
import { AddListing } from './add-listing/add-listing';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'listing/:id', component: ListingDetail },
  { path: 'add-listing', component: AddListing },
];