import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { map } from 'rxjs';
import { DonatebloodDialogComponent } from '../dialog/donateblood-dialog/donateblood-dialog.component';

@Component({
  selector: 'app-blood-donation',
  templateUrl: './blood-donation.component.html',
  styleUrls: ['./blood-donation.component.sass']
})
export class BloodDonationComponent {

  private breakpointObserver = inject(BreakpointObserver);

  constructor(private donateDialog: MatDialog) {}

  /** Based on the screen size, switch from standard to one column per row */
  cardLayout = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map(({ matches }) => {
      if (matches) {
        return {
          columns: 1,
          miniCard: { cols: 1, rows: 1 },
          chart: { cols: 1, rows: 2 },
          table: { cols: 1, rows: 4 },
        };
      }
 
     return {
        columns: 4,
        miniCard: { cols: 1, rows: 1 },
        chart: { cols: 2, rows: 2 },
        table: { cols: 4, rows: 4 },
      };
    })
  );

  donateBlood(){
      const dialogConfig = new MatDialogConfig();
      const dialogRef = this.donateDialog.open(DonatebloodDialogComponent, dialogConfig);
  }
}
