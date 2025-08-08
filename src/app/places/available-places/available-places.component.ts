import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Place } from '../place.model';
import { PlacesComponent } from '../places.component';
import { PlacesContainerComponent } from '../places-container/places-container.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';
import { PlacesService } from '../places.service';

@Component({
  selector: 'app-available-places',
  standalone: true,
  templateUrl: './available-places.component.html',
  styleUrl: './available-places.component.css',
  imports: [PlacesComponent, PlacesContainerComponent],
  // providers:[HttpClientModule]
})
export class AvailablePlacesComponent implements OnInit {
  places = signal<Place[] | undefined>(undefined);
  isFetching = signal(false);
  error = signal('');
  private destroyRef = inject(DestroyRef);

  constructor(private http: HttpClient,
    private service: PlacesService
  ) {

  }

  ngOnInit() {
    this.isFetching.set(true);
    // const subscription = this.http.get<{places:Place[]}>('http://localhost:3000/places').subscribe({
    //   next: (res) => {
    //     console.log(res.places);
    //   },
    //   error: (err) => {
    //     console.log(err);
    //   }
    // })


    //http configuration object passed observe:response
    // const subscription = this.http.get<{ places: Place[] }>('http://localhost:3000/places', {
    //   observe: 'response'
    // }).subscribe({
    //   next: (response) => {
    //     console.log(response);
    //     console.log(response.body?.places);
    //   },
    //   error: (err) => {
    //     console.log(err);
    //   }
    // })

    //observe-events
    //     const subscription = this.http.get<{ places: Place[] }>('http://localhost:3000/places', {
    //   observe: 'events'
    // }).subscribe({
    //   next: (events) => {
    //     console.log(events);
    //   //  console.log(events.body?.places);
    //   },
    //   error: (err) => {
    //     console.log(err);
    //   }
    // })

    // const subscription = this.http.get<{ places: Place[] }>('http://localhost:3000/places').pipe(
    //   map((resData) =>  resData.places )
    // ).subscribe({
    //   next: (resData) => {
    //     console.log(resData);
    //     this.places.set(resData.places)
    //   },
    //   error: (err) => {
    //     console.log(err);
    //   }
    // })

    const subscription = this.http
      .get<{ places: Place[] }>('http://localhost:3000/places')
      .pipe(
        map((resData) => resData.places), // ✅ return places array
        catchError((error) => {
          return throwError(() =>
            new Error('something went wrong bro....!'))

        }
        )

      )
      .subscribe({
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


    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    })


  }

  onSelectPlace(selecteselectedPlace: Place) {
    // this.http.put('http://localhost:3000/user-places', {
    //   placeId: selecteselectedPlace.id
    // }).subscribe({
    //   next: (val) => {
    //     console.log(val);
    //   }
    // })

    // this.service.addPlaceToUserPlaces(selecteselectedPlace.id).subscribe({
    //   next: (resData) => {
    //     console.log(resData);
    //   }
    // })

    this.service.addPlaceToUserPlaces(selecteselectedPlace).subscribe({
      next: (resData) => {
        console.log(resData);
      }
    })
  }
}
