import { Component, OnInit } from '@angular/core';
import { StoreService } from 'src/app/services/store.service';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.sass']
})
export class ReservationsComponent implements OnInit {
  reservationData: any[] = [];
  constructor(
    private storeService: StoreService
  ) {}
  ngOnInit() {
    const storeId = localStorage.getItem("storeId");
    this.storeService.getStorePurchases(storeId).subscribe(response => {
      this.reservationData = response[0].storeReservationDetails.filter((x: any) => x.status.toLowerCase() === "waiting");
    }, error => {
      alert("An error occured");
    });
  }
  completePurchase(reservationId: any) {
    this.storeService.completePurchase(reservationId).subscribe(response => {
      alert(response.message);
    }, error => {
      alert("An error occured");
    })
  }
}
