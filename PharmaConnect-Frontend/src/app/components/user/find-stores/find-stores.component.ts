import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-find-stores',
  templateUrl: './find-stores.component.html',
  styleUrls: ['./find-stores.component.sass']
})
export class FindStoresComponent implements OnInit {
  currentLocation: any;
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
    this.userService.getGeolocationDetails().subscribe(response => {
      this.currentLocation = response;
      this.getMedicalStores();
      this.isLoading = false;
    }, error => {
      alert("An error occured.");
    });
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
                  "latitude": this.currentLocation.latitude,
                  "longitude": this.currentLocation.longitude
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
