import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import { MedDialogComponent } from '../dialog/med-dialog/med-dialog.component';
import { BuyDialogComponent } from '../dialog/buy-dialog/buy-dialog.component';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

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
  minCollectionTime = new Date().toISOString().split(":").slice(0, 2).join(":");
  maxCollectionTime = new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split(":").slice(0, 2).join(":");
  buy_med: any;
  quantity: number = 0;
  reservedUntil: string = new Date(new Date().setHours(new Date().getHours() + 3)).toISOString();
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

  findStoresForDrugs(drug:any) {
      this.buyNowClicked = true;
      this.buy_med = drug;
      this.userService.getStoresForMedicines(drug.drugId).subscribe(data => {
        this.filteredStores = data;
      }, error => {
        alert("An error occurred");
      })
  }

  reserveDrug(store: any) {
    const reserveRequest = {
      userEmailId: localStorage.getItem("emailId"),
      storeId: store.storeId,
      drugId: store.drugId,
      quantity: this.quantity,
      reservationMadeOn: new Date().toISOString(),
      reservedUntil: this.reservedUntil
    };
    console.log(reserveRequest);
  }

  med_list(){
    this.buyNowClicked = false;
  }
}