import { Component } from '@angular/core';

@Component({
  selector: 'app-previous-orders',
  templateUrl: './previous-orders.component.html',
  styleUrls: ['./previous-orders.component.sass']
})
export class PreviousOrdersComponent {

  orders = [
    {
      'bookingID': 1,
      'name': 'A',
      'quantity': 10,
      'price': 45,
      'date': '20/10/2023',
      'storeID': 1,
      'store' : 'Lawton'
    },
    {
      'bookingID': 1,
      'name': 'B',
      'quantity': 50,
      'price': 20,
      'date': '20/10/2023',
      'storeID': 1,
      'store' : 'Lawton'
    },
    {
      'bookingID': 1,
      'name': 'D',
      'quantity': 20,
      'price': 100,
      'date': '20/10/2023',
      'storeID': 1,
      'store' : 'Lawton'
    },
    {
      'bookingID': 2,
      'name': 'C',
      'quantity': 15,
      'price': 10,
      'date': '10/10/2023',
      'storeID': 2,
      'store' : 'Shoppers'
    },
    {
      'bookingID': 2,
      'name': 'D',
      'quantity': 10,
      'price': 100,
      'date': '10/10/2023',
      'storeID': 2,
      'store' : 'Shoppers'
    },
    {
      'bookingID': 3,
      'name': 'A',
      'quantity': 10,
      'price': 45,
      'date': '05/10/2023',
      'storeID': 1,
      'store' : 'Lawton'
    },
    {
      'bookingID': 3,
      'name': 'B',
      'quantity': 5,
      'price': 20,
      'date': '05/10/2023',
      'storeID': 1,
      'store' : 'Lawton'
    },
    {
      'bookingID': 3,
      'name': 'C',
      'quantity': 10,
      'price': 10,
      'date': '05/10/2023',
      'storeID': 1,
      'store' : 'Lawton'
    }

  ]
}
