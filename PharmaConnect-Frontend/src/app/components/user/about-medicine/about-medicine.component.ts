import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import { MedDialogComponent } from '../dialog/med-dialog/med-dialog.component';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { StoreinfoDialogComponent } from '../dialog/storeinfo-dialog/storeinfo-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-about-medicine',
  templateUrl: './about-medicine.component.html',
  styleUrls: ['./about-medicine.component.sass']
})

export class AboutMedicineComponent implements OnInit {

  searchTerm: string = '';
  drugs: any[] = [];
  filteredData: any[] = [];
  nearbyStores: any[] = [];
  farawayStores: any[] = [];
  filteredStores: any[] = [];
  buyNowClicked = false;
  buy_med: any;
  geolocationDetails: any;
  quantity: number = 0;
  lockAcquiredTime: number = 180;

  constructor(
    private InfoDialog: MatDialog,
    private router: Router,
    private userService: UserService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.userService.getGeolocationDetails().subscribe(response => {
      this.geolocationDetails = response;
      console.log(this.geolocationDetails);
    }, error => {
      this._snackBar.open("Error occured");
    });
    this.userService.getAllDrugs().subscribe(data => {
      this.drugs = data;
      this.filteredData = this.drugs;
    }, error => {
      this._snackBar.open("Error occured");
    });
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
        this.nearbyStores = data.filter((store: any) => store.zipcode.trim().slice(0, 3) === this.geolocationDetails.postal);
        this.farawayStores = data.filter((store: any) => store.zipcode.trim().slice(0, 3) !== this.geolocationDetails.postal);
        for (let store of [...this.nearbyStores, ...this.farawayStores]) {
          this.filteredStores.push({...store, bookQuantity: 1, lockAcquiredTime: 10})
        }
        console.log(this.filteredStores);
      }, error => {
        this._snackBar.open("Error occured");
      });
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
      this._snackBar.open("Drug has been successfully reserved", "Close");
      this.findStoresForDrugs(this.buy_med);
    }, error => {
      this._snackBar.open("An error occured");
    });
    console.log(reserveRequest);
  }

  med_list(){
    this.buyNowClicked = false;
  }
}