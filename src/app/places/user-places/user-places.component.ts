import { Component, DestroyRef, OnInit, signal } from '@angular/core';

import { PlacesContainerComponent } from '../places-container/places-container.component';
import { PlacesComponent } from '../places.component';
import { HttpClient } from '@angular/common/http';
import { Place } from '../place.model';
import { catchError, map, throwError } from 'rxjs';
import { PlacesService } from '../places.service';

@Component({
  selector: 'app-user-places',
  standalone: true,
  templateUrl: './user-places.component.html',
  styleUrl: './user-places.component.css',
  imports: [PlacesContainerComponent, PlacesComponent],
})
export class UserPlacesComponent implements OnInit {

  constructor(
    private http: HttpClient,
    private destroyRef: DestroyRef,
    private service: PlacesService
  ) {

  }

  places = signal<Place[] | undefined>(undefined);
  isFetching = signal(false);
  error = signal('');
  // places = this.service.loadUserPlaces;

  ngOnInit() {
    //  const subscription = this.http.get<{ places: Place[] }>('http://localhost:3000/user-places')
    //     .pipe(
    //       map((resData) => resData.places), // ✅ return places array
    //       catchError((error) => {
    //         return throwError(() =>
    //           new Error('something went wrong bro....!'))

    //       }
    //       )

    //     )
    this.service.loadAvailablePlaces().subscribe({
      next: (places) => {
        console.log(places);
        this.places.set(places); // Assuming 'places' is a signal or state setter
      },
      error: (err: Error) => {
        this.error.set(err.message);
        // this.error.set("something went wrong plz check ")
        console.log(err);
      },
      complete: () => {
        this.isFetching.set(false);
      }
    });


    // this.destroyRef.onDestroy(() => {
    //   subscription.unsubscribe();
    // })
  }

  OnRemovePlace(place: Place) {
    this.service.removeUserPlace(place).subscribe();
  }
}
