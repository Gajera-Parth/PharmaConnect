import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-find-stores',
  templateUrl: './find-stores.component.html',
  styleUrls: ['./find-stores.component.sass']
})
export class FindStoresComponent implements OnInit {
  currentLocation: GeolocationPosition;
  medicalStores: any[] = [];
  isLoading = false;
  filterBy = "POPULARITY";

  constructor(
    private userService: UserService, private _snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.isLoading = true;
    this.getCurrentLocationDetails();
  }

  getCurrentLocationDetails() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.currentLocation = position;
        this.getMedicalStores();
        this.isLoading = false;
      }, (error: GeolocationPositionError) => {
        switch(error.code) {
          case error.PERMISSION_DENIED:
            alert("User denied the request for Geolocation.");
            break;
          case error.POSITION_UNAVAILABLE:
            alert("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            alert("The request to get user location timed out.");
            break;
        }
      });
    } else {
      alert("Geolocation services not available on this browser.");
    }
  }

  getMedicalStores() {
    const requestBody = {
      "includedTypes": [
          "pharmacy"
      ],
      "maxResultCount": 20,
      "rankPreference": this.filterBy,
      "locationRestriction": {
          "circle": {
              "center": {
                  "latitude": this.currentLocation.coords.latitude,
                  "longitude": this.currentLocation.coords.longitude
              },
              "radius": 20000.0
          }
      }
    };
    this.userService.getMedicalStoresInCurrentLocation(requestBody).subscribe((response) => {
      this.medicalStores = response.places;
    }, (error) => {
      this._snackBar.open("Error while fetching store data.");
    })
  }

  onFilterChange() {
    this.getMedicalStores();
  }
}
