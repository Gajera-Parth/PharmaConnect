import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StoreService } from 'src/app/services/store.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.sass']
})
export class OrdersComponent implements OnInit {
  ordersData: any[];
  constructor(
    private storeService: StoreService, private _snackBar: MatSnackBar
  ) {}
  ngOnInit(): void {
    const storeId = localStorage.getItem("storeId");
    this.storeService.getStorePurchases(storeId).subscribe((data: any) => {
       this.ordersData = data[0].storeReservationDetails.filter((x: any) => x.status.toLowerCase() !== "hold");
    }, (error) => {
      this._snackBar.open(error);
    });
  }
  displayedColumns: string[] = ['code', 'medicineName', 'companyName', 'quantity', 'expirationDate', 'price'];
  columnNames: string[] = ['Code', 'Medicine Name', 'Company Name', 'Quantity', 'Expiration Date', 'Price'];
}
