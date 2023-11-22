import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.sass']
})
export class UserDashboardComponent implements OnInit {
  reservations: any[] = [];
  constructor(
    private userService: UserService, private _snackBar: MatSnackBar
  ) {}
  ngOnInit(): void {
    const emailId = localStorage.getItem("emailId");
    this.userService.getUserBookings(emailId).subscribe(response => {
      this.reservations = response[0].userReservationDetails.filter((x: any) => x.status.toLowerCase() === 'waiting');
    }, error => {
      this._snackBar.open("En error occured");
    })
  }

  onOrderItemClick(itemId: number) {
    console.log(itemId);
  }
}
