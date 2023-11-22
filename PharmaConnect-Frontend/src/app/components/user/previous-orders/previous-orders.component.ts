import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-previous-orders',
  templateUrl: './previous-orders.component.html',
  styleUrls: ['./previous-orders.component.sass']
})
export class PreviousOrdersComponent implements OnInit {

  orders: any[] = [];
  constructor(
    private userService: UserService
  ) {}

  ngOnInit(): void {
      const emailId = localStorage.getItem("emailId");
      this.userService.getUserBookings(emailId).subscribe(response => {
        this.orders = response[0].userReservationDetails.filter((x: any) => x.status.toLowerCase() !== 'waiting');
      }, error => {
        alert("An error occured");
      })
  }

  onOrderItemClick(itemId: number) {
    console.log(itemId);
  }
}
