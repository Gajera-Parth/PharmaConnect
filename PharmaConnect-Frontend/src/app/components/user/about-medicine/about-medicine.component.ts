import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import { MedDialogComponent } from '../dialog/med-dialog/med-dialog.component';
import { BuyDialogComponent } from '../dialog/buy-dialog/buy-dialog.component';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { StoreinfoDialogComponent } from '../dialog/storeinfo-dialog/storeinfo-dialog.component';

@Component({
  selector: 'app-about-medicine',
  templateUrl: './about-medicine.component.html',
  styleUrls: ['./about-medicine.component.sass']
})

export class AboutMedicineComponent implements OnInit {

  searchTerm: string = '';
  drugs: any[] = [];
  filteredData: any[] = [];
  filteredStores: any[] = [];
  buyNowClicked = false;
  buy_med: any;
  quantity: number = 0;
  lockAcquiredTime: number = 180;

  constructor(
    private InfoDialog: MatDialog,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
      this.userService.getAllDrugs().subscribe(data => {
        this.drugs = data;
        this.filteredData = this.drugs;
      }, error => {
        alert("An error occured");
      })
  }

  onSearch() {
    if (this.searchTerm) {
      this.filteredData = this.drugs.filter(item =>
        item.drug_name.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
        item.company_name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredData = this.drugs;
    }
  }

  LearnMore(data:any) {
    const dialogConfig = new MatDialogConfig();

    const drug = this.filteredData.filter(x => x.code === data.code)[0];
    dialogConfig.data = drug;

    const dialogRef = this.InfoDialog.open(MedDialogComponent, dialogConfig);
  }

  KnowMore(store:any) {
    const dialogConfig = new MatDialogConfig();

    dialogConfig.data = store;

    const dialogRef = this.InfoDialog.open(StoreinfoDialogComponent, dialogConfig);
  }
  

  findStoresForDrugs(drug:any) {
      this.buyNowClicked = true;
      this.buy_med = drug;
      this.filteredStores = [];
      this.userService.getStoresForMedicines(drug.drugId).subscribe(data => {
        for (let i of data) {
          this.filteredStores.push({...i, bookQuantity: 0, lockAcquiredTime: 180})
        }
        console.log(this.filteredStores);
      }, error => {
        alert("An error occurred");
      })
  }

  reserveDrug(store: any) {
    const reserveRequest = {
      user_email: localStorage.getItem("emailId"),
      store_id: store.storeId,
      drug_id: store.drugId,
      quantity: store.bookQuantity,
      lockAcquiredTime: store.lockAcquiredTime
    };
    this.userService.reserveMedicine(reserveRequest).subscribe(response => {
      alert("Drug has been successfully reserved");
      this.findStoresForDrugs(this.buy_med);
    }, error => {
      alert("An error occured");
    });
    console.log(reserveRequest);
  }

  med_list(){
    this.buyNowClicked = false;
  }
}