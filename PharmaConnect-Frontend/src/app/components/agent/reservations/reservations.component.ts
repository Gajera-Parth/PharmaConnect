import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StoreService } from 'src/app/services/store.service';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.sass']
})
export class ReservationsComponent implements OnInit {
  reservationData: any[] = [];
  constructor(
    private storeService: StoreService, private _snackBar: MatSnackBar
  ) {}
  ngOnInit() {
    const storeId = localStorage.getItem("storeId");
    this.storeService.getStorePurchases(storeId).subscribe(response => {
      this.reservationData = response[0].storeReservationDetails.filter((x: any) => x.status.toLowerCase() === "waiting");
    }, error => {
      this._snackBar.open("Error occured. Try Again");
    });
  }
  completePurchase(reservationId: any) {
    this.storeService.completePurchase(reservationId).subscribe(response => {
      this._snackBar.open(response.message);
    }, error => {
      this._snackBar.open("Error occured. Try Again");
    })
  }
}
