import { Injectable, signal } from '@angular/core';

import { Place } from './place.model';
import { map, catchError, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ErrorService } from '../shared/error.service';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {

  constructor(
    private http: HttpClient,
    private errorService: ErrorService
  ) {

  }
  private userPlaces = signal<Place[]>([]);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces('http://localhost:3000/places', 'something went wrong ..plz try again later..!')
  }

  loadUserPlaces() {
    return this.fetchPlaces('https://localhost:3000/user-places', 'something went wrong happen')
  }

  // addPlaceToUserPlaces(placeId: string) {
  //   return this.http.put('http://localhost:3000/user-places', {
  //     placeId,
  //   })
  // }

  addPlaceToUserPlaces(place: Place) {
    const prevPlcaes = this.userPlaces();

    if (prevPlcaes.some((p) =>
      p.id === place.id
    )) {

      this.userPlaces.update((prev) => [...prev, place])
    }
    return this.http.put('http://localhost:3000/user-places', {
      placeId: place.id,
    }).pipe(
      catchError((error) => {

        this.userPlaces.set(prevPlcaes);
        this.errorService.showError('FAILED TO STORE SELECTED PLACES.....')
        return throwError(() => {
          new Error('FAILED TO STORE SELECTED PLACES.....')
        })
      })
    )
  }

  removeUserPlace(place: Place) {

    const prevPlcaes = this.userPlaces();

    if (prevPlcaes.some(p => p.id === place.id)) {
      this.userPlaces.update((prev: Place[]) => prev.filter(p => p.id !== place.id));

    }

    return this.http.delete(`http://localhost:3000/user-places/` + place.id).pipe(
      catchError((error) => {

        this.userPlaces.set(prevPlcaes);
        this.errorService.showError('FAILED TO REMOVE SELECTED PLACES.....')
        return throwError(() => {
          new Error('FAILED TO STORE SELECTED PLACES.....')
        })
      })
    )

  }

  private fetchPlaces(url: string, errorMessage: string) {
    return this.http.get<{ places: Place[] }>(url)
      .pipe(
        map((resData) => resData.places), // ✅ return places array
        catchError((error) => {
          return throwError(() =>
            new Error(errorMessage))

        }
        )

      )
  }
}
