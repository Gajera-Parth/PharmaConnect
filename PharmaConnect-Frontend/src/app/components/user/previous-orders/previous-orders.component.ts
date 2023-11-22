import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-previous-orders',
  templateUrl: './previous-orders.component.html',
  styleUrls: ['./previous-orders.component.sass']
})
export class PreviousOrdersComponent implements OnInit {

  orders: any[] = [];
  constructor(
    private userService: UserService,private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
      const emailId = localStorage.getItem("emailId");
      this.userService.getUserBookings(emailId).subscribe(response => {
        this.orders = response[0].userReservationDetails.filter((x: any) => x.status.toLowerCase() !== 'waiting');
      }, error => {
        this._snackBar.open("Erro occured");
      })
  }

  onOrderItemClick(itemId: number) {
    console.log(itemId);
  }
}
