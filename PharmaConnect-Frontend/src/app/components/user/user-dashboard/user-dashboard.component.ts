import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.sass']
})
export class UserDashboardComponent implements OnInit {
  constructor(
    private userService: UserService
  ) {}
  ngOnInit(): void {
      const userEmail = localStorage.getItem('emailId');
      this.userService.getReservedBookings(userEmail).subscribe(response => {
        console.log(response.message);
      }, error => {
        alert("An error occured");
      });
  }

  order = [
    {
      'orderID': 10,
      'name': 'A',
      'quantity': 30,
      'price': 60,
      'date': '23/10/2023',
      'storeID': 1,
      'store' : 'Lawtons',
      'status': 'pending'
    },
    {
      'orderID': 10,
      'name': 'B',
      'quantity': 10,
      'price': 90,
      'date': '23/10/2023',
      'storeID': 1,
      'store' : 'Lawtons',
      'status': 'pending'
    },
    {
      'orderID': 10,
      'name': 'C',
      'quantity': 100,
      'price': 20,
      'date': '23/10/2023',
      'storeID': 1,
      'store' : 'Lawtons',
      'status': 'pending'
    }
  ]
}
