import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-storeinfo-dialog',
  templateUrl: './storeinfo-dialog.component.html',
  styleUrls: ['./storeinfo-dialog.component.sass']
})
export class StoreinfoDialogComponent {

  rating: any;
  comment: any;
  constructor(private dialogRef: MatDialogRef<StoreinfoDialogComponent>, @Inject(MAT_DIALOG_DATA) public store: any) {}

  rate(index: number){
    this.rating = index;
  }
  close() {
    this.dialogRef.close({isSave: false, data: this.store});
  }

}
