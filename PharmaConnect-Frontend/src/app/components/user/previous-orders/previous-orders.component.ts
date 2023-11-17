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
      const userId = localStorage.getItem("userId");
      this.userService.getUserBookings(userId).subscribe(response => {
        this.orders = response;
      }, error => {
        alert("An error occured");
      })
  }
  // orders = [
  //   {
  //     'bookingID': 1,
  //     'name': "PREMARIN TABLETS 1.25MG",
  //     'quantity': 10,
  //     'price': 45,
  //     'date': '20/10/2023',
  //     'storeID': 1,
  //     'store' : 'Lawton',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 1,
  //     'name': 'B',
  //     'quantity': 50,
  //     'price': 20,
  //     'date': '20/10/2023',
  //     'storeID': 1,
  //     'store' : 'Lawton',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 1,
  //     'name': 'D',
  //     'quantity': 20,
  //     'price': 100,
  //     'date': '20/10/2023',
  //     'storeID': 1,
  //     'store' : 'Lawton',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 2,
  //     'name': 'C',
  //     'quantity': 15,
  //     'price': 10,
  //     'date': '10/10/2023',
  //     'storeID': 2,
  //     'store' : 'Shoppers',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 2,
  //     'name': 'D',
  //     'quantity': 10,
  //     'price': 100,
  //     'date': '10/10/2023',
  //     'storeID': 2,
  //     'store' : 'Shoppers',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 3,
  //     'name': 'A',
  //     'quantity': 10,
  //     'price': 45,
  //     'date': '05/10/2023',
  //     'storeID': 1,
  //     'store' : 'Lawton',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 3,
  //     'name': 'B',
  //     'quantity': 5,
  //     'price': 20,
  //     'date': '05/10/2023',
  //     'storeID': 1,
  //     'store' : 'Lawton',
  //     'status': 'Delivered'
  //   },
  //   {
  //     'bookingID': 3,
  //     'name': 'C',
  //     'quantity': 10,
  //     'price': 10,
  //     'date': '05/10/2023',
  //     'storeID': 1,
  //     'store' : 'Lawton',
  //     'status': 'Delivered'
  //   }

  // ]

  onOrderItemClick(itemId: number) {
    console.log(itemId);
  }
}
