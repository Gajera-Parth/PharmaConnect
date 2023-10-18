import { Component } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import { NewMedComponent } from '../dialog/new-med/new-med.component';
import { DeleteMedComponent } from '../dialog/delete-med/delete-med.component';
import { UpdateMedComponent } from '../dialog/update-med/update-med.component';


@Component({
  selector: 'app-dashcopy',
  templateUrl: './dashcopy.component.html',
  styleUrls: ['./dashcopy.component.sass']
})
export class DashcopyComponent {

  data = [
    {
      id: 1,
      name: 'A',
      count: 10
    },
    {
      id: 2,
      name: 'B',
      count: 20
    },
    {
      id: 3,
      name: 'C',
      count: 30
    },
    {
      id: 4,
      name: 'D',
      count: 40
    }
  ]

  constructor(private addDialog: MatDialog,private updateDialog: MatDialog,private deleteDialog: MatDialog) {}

    AddDialog() {

        const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;

        this.addDialog.open(NewMedComponent, dialogConfig);

        const dialogRef = this.addDialog.open(NewMedComponent, dialogConfig);

        dialogRef.afterClosed().subscribe(
          res => {
            if(res!==undefined){
              this.data.push(res)
            }
            this.addDialog.closeAll();
          });
    }

    UpdateDialog(id:any){
      const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;
        dialogConfig.data = this.data.filter(x => x.id === id)[0];

        let arg = this.data.filter(x => x.id === id)[0];

        this.updateDialog.open(UpdateMedComponent, {data: arg});

        const dialogRef = this.updateDialog.open(UpdateMedComponent, dialogConfig);

        dialogRef.afterClosed().subscribe(
          res => {
            this.data= this.data.map( x=> {
              if(x.id === res.id){
                return res;
              }
              return x;
            });
            this.updateDialog.closeAll();
          });
    }

    DeleteDialog(id:number){
      const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;

        this.deleteDialog.open(DeleteMedComponent, dialogConfig);

        const dialogRef = this.deleteDialog.open(DeleteMedComponent, dialogConfig);

        dialogRef.afterClosed().subscribe(
          res => {
            if( res === true){
                this.data = this.data.filter(x => x.id!=id)
            }
            this.deleteDialog.closeAll();
          });
    }

}
