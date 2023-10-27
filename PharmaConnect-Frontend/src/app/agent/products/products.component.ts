import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import { NewMedComponent } from './dialog/new-med/new-med.component';
import { DeleteMedComponent } from './dialog/delete-med/delete-med.component';
import { UpdateMedComponent } from './dialog/update-med/update-med.component';
import { StoreService } from 'src/app/services/store.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.sass']
})
export class ProductsComponent implements OnInit {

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
  drugsData: any[];

  constructor(
    private addDialog: MatDialog,
    private updateDialog: MatDialog,
    private deleteDialog: MatDialog,
    private storeService: StoreService
  ) {}
  ngOnInit(): void {
    this.storeService.getAllDrugs().subscribe((data: any) => {
      this.drugsData = data;
    }, (error) => {
      alert(`An error has occured: ${error}`);
    });
  }

    AddDialog() {
        const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;
        dialogConfig.data = this.drugsData;

        this.addDialog.open(NewMedComponent, {data: this.drugsData});

        const dialogRef = this.addDialog.open(NewMedComponent, dialogConfig);

        dialogRef.afterClosed().subscribe(
          res => {
            if (res.isSave) {
              this.drugsData.push({
                drug_id: this.drugsData.length + 1,
                drug_name: this.drugsData.filter(x => x.code === res.data.code)[0].drug_name,
                code: res.data.code,
                quantity: res.data.quantity,
                unit_price: this.drugsData.filter(x => x.code === res.data.code)[0].unit_price,
                company_name: this.drugsData.filter(x => x.code === res.data.code)[0].company_name,
                production_date: this.drugsData.filter(x => x.code === res.data.code)[0].production_date,
                expiration_date: this.drugsData.filter(x => x.code === res.data.code)[0].expiration_date,
                prescription: true
              });
              this.drugsData = [...this.drugsData];
              console.log(this.drugsData);
              const insertData = {
                drug_id: this.drugsData.length + 1,
                store_id: 33,
                unit_price: this.drugsData.filter(x => x.code === res.data.code)[0].unit_price,      
                quantity: res.data.quantity,
                code: res.data.code
              };
              this.storeService.addDrug(insertData).subscribe((data) => {
                console.log('Drug Inserted successfully'); 
              }, (error) => {});
            }
            this.addDialog.closeAll();
          });
    }

    UpdateDialog(code:any){
      const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;
        dialogConfig.data = this.drugsData.filter(x => x.code === code)[0];

        let arg = this.drugsData.filter(x => x.code === code)[0];

        this.updateDialog.open(UpdateMedComponent, {data: arg});

        const dialogRef = this.updateDialog.open(UpdateMedComponent, dialogConfig);

        dialogRef.afterClosed().subscribe(
          res => {
            if (res.isSave) {
              let updateItem: any;
              this.drugsData = this.drugsData.map(x=> {
                if(x.code === res.data.code){
                  updateItem = {
                    company_name: x.company_name,
                    expiration_date: x.expiration_date,
                    unit_price: x.unit_price,
                    quantity: res.data.quantity,
                    drug_name: res.data.medicineName,
                    code: res.data.code
                  };
                  return updateItem;
                }
                return x;
              });
              const updateData = {
                drug_id: 1,
                store_id: 33,
                unit_price: updateItem.unit_price,      
                quantity: updateItem.quantity,
                code: updateItem.code
              };
              this.storeService.updateDrug(updateData).subscribe((data) => {
                console.log('Drug Updated successfully'); 
              }, (error) => {});
            }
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
            if(res === true){
                const drug = this.drugsData.filter(x => x.code === id); 
                if (drug.length > 0) {
                    this.storeService.deleteDrug(drug[0].drug_id, 33).subscribe((data) => {
                    console.log('Drug Deleted successfully'); 
                  }, (error) => {});
                }
                this.drugsData = this.drugsData.filter(x => x.code != id);
            }
            this.deleteDialog.closeAll();
          });
    }

}
