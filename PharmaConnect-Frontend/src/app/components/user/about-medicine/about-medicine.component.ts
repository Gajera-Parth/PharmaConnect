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
  filteredData: any[] = [];
  buyNowClicked = false;
  buy_med: any; 
  constructor(
    private InfoDialog: MatDialog,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
      this.userService.getAllDrugs().subscribe(data => {
        this.filteredData = data;
      }, error => {
        alert("An error occured");
      })
  }

  onSearch() {
    if (this.searchTerm) {
      this.filteredData = this.drugs.filter(item =>
        item.DRUG_NAME.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredData = this.drugs;
    }
  }

  LearnMore(data:any){
    const dialogConfig = new MatDialogConfig();

        const drug = this.drugs.filter(x => x.CODE === data.CODE)[0];
        dialogConfig.data = drug;

        const dialogRef = this.InfoDialog.open(MedDialogComponent, dialogConfig);
  }
  buy(data:any){
      this.buyNowClicked = true;
      this.buy_med = data;
  }

  med_list(){
    this.buyNowClicked = false;
  }
  drugs = [
    {
      "DRUG_NAME": "PREMARIN TABLETS 0.625MG",
      "CODE": 544,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "03\/15\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 1.25MG",
      "CODE": 545,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 2.5MG",
      "CODE": 546,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "03\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE TAB 125MG",
      "CODE": 91,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE PRIMIDONE TABLETS 250MG",
      "CODE": 1017,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "AYERST VETERINARY LABORATORIES",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE TAB 250MG",
      "CODE": 3067,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RADIOSTOL CAP 50000IU",
      "CODE": 110,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPADERM CREAM 0.025%",
      "CODE": 1018,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTACYL GRANULES 2.0GM",
      "CODE": 106,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYLNITRITE GLASS CAP 5MIN",
      "CODE": 108,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RADIOSTOL SOLUTION 100000IU\/ML",
      "CODE": 109,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/30\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTACYL SUSP 0.6GM\/5ML",
      "CODE": 105,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CARBACHOL TAB 2MG",
      "CODE": 107,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "STILBOESTROL TAB 0.1MG",
      "CODE": 111,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "STILBOESTROL TAB 0.5MG",
      "CODE": 112,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALUPENT LIQ 50MG\/ML",
      "CODE": 1551,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DULCOLAX",
      "CODE": 1554,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DULCOLAX",
      "CODE": 1555,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "SANOFI CONSUMER HEALTH INC",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALUPENT TAB 20MG",
      "CODE": 1550,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/12\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN FOR INJECTION 250MG",
      "CODE": 939,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 500MG",
      "CODE": 894,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 1GM",
      "CODE": 895,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 2000MG",
      "CODE": 903,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "04\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEMADRIN ELX",
      "CODE": 964,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AEROSPORIN STERILE POWDER",
      "CODE": 951,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MARZINE INJ 50MG\/ML",
      "CODE": 8965,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LANOXIN INJ 0.05MG\/ML PEDIATRIC",
      "CODE": 1411,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LANOXIN INJ 0.25MG\/ML",
      "CODE": 1410,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VASOXYL INJ 20MG\/ML",
      "CODE": 963,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SUDAFED SYR 30MG\/5ML",
      "CODE": 962,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "BURROUGHS WELLCOME INC.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ZYLOPRIM 100",
      "CODE": 1187,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "IMURAN",
      "CODE": 1192,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "03\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MYLERAN",
      "CODE": 959,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LEUKERAN",
      "CODE": 1193,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LANOXIN TAB 0.25MG",
      "CODE": 1481,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALKERAN",
      "CODE": 1195,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PURINETHOL",
      "CODE": 960,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEMADRIN TAB 5MG",
      "CODE": 958,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SUDAFED TAB 60MG",
      "CODE": 961,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "BURROUGHS WELLCOME INC.",
      "PRODUCTION_DATE": "09\/26\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DARAPRIM",
      "CODE": 1116,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "AMEDRA PHARMACEUTICALS LLC",
      "PRODUCTION_DATE": "08\/23\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUINIDINE SULFATE TAB 200MG",
      "CODE": 1194,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "POLYSPORIN TOPICAL FIRST AID ANTIBIOTIC OINTMENT",
      "CODE": 1188,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LOCACORTEN .03%",
      "CODE": 559,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/11\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VIOFORM 3%",
      "CODE": 807,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "02\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ROGITINE 5MG\/VIAL",
      "CODE": 802,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ISMELIN 25MG",
      "CODE": 806,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "CIBA PHARMACEUTICALS, CIBA-GEIGY CANADA LTD.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 10MG",
      "CODE": 119,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "03\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 25MG",
      "CODE": 804,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 50MG",
      "CODE": 805,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RITALIN 10MG",
      "CODE": 800,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RITALIN 20MG",
      "CODE": 801,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METANDREN 10MG",
      "CODE": 13696,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METANDREN 25MG",
      "CODE": 13363,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SERPASIL 0.25MG",
      "CODE": 803,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIOFORM 3%",
      "CODE": 808,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OESTRILIN CREME VAGINALE 1MG",
      "CODE": 653,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RUBION 1000",
      "CODE": 680,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "02\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OESTRILIN CONES VAGINAUX",
      "CODE": 125,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "01\/12\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CHOLOXIN TABLET 4MG",
      "CODE": 104,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "BOOTS PHARMACEUTICALS LTD.",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "OSTOFORTE",
      "CODE": 161,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "MERCK CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LERITINE INJ 25MG\/ML",
      "CODE": 155,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "01\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PAPAVERINE HYDROCHLORIDE INJECTION USP",
      "CODE": 160,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "SANDOZ CANADA INCORPORATED",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MEGACILLIN 500 SUS",
      "CODE": 152,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LERITINE TABLETS 25MG",
      "CODE": 154,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "642 TAB",
      "CODE": 662,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPYL-THYRACIL",
      "CODE": 158,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/01\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPYL-THYRACIL",
      "CODE": 159,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "WARFILONE TAB 5MG",
      "CODE": 163,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTROPHEN 325MG TABLETS",
      "CODE": 157,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTROPHEN ECT 650MG",
      "CODE": 468,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SINTROM",
      "CODE": 1118,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SINTROM",
      "CODE": 1084,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEGRETOL",
      "CODE": 777,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/19\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HYGROTON 50MG",
      "CODE": 1119,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PERTOFRANE 25MG",
      "CODE": 1098,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 10MG",
      "CODE": 164,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "10\/01\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 25MG",
      "CODE": 2038,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 50MG",
      "CODE": 1099,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ANTURAN 100MG",
      "CODE": 1149,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ANTURAN 200MG",
      "CODE": 1120,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 CRM 0.05%",
      "CODE": 170,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE CRM 0.1%",
      "CODE": 169,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "01\/30\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 LOT 0.05%",
      "CODE": 824,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE LOT 0.1%",
      "CODE": 171,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNESOL EYE AND EAR DROPS",
      "CODE": 497,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNESOL RETENTION ENEMAS",
      "CODE": 167,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 125MG",
      "CODE": 179,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/01\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 250MG",
      "CODE": 180,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 500MG",
      "CODE": 181,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 50MCG",
      "CODE": 176,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 100MCG",
      "CODE": 177,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 200MCG",
      "CODE": 185,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 300MCG",
      "CODE": 178,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BACITRACIN ONT 500UNIT\/GM",
      "CODE": 165,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 ONT 0.05%",
      "CODE": 173,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE ONT 0.1%",
      "CODE": 172,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SURFAK  240MG",
      "CODE": 865,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "03\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "REVERIN 275MG",
      "CODE": 3,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LASIX TABS 40 MG",
      "CODE": 1083,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DIABETA 5MG",
      "CODE": 1095,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ORINASE 0.5GM",
      "CODE": 2,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ORINASE 1GM",
      "CODE": 4,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "02\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DALMANE",
      "CODE": 4697,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "VALEANT CANADA LP \/ VALEANT CANADA S.E.C.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DALMANE",
      "CODE": 1466,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "VALEANT CANADA LP \/ VALEANT CANADA S.E.C.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MATULANE",
      "CODE": 938,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "LEADIANT BIOSCIENCES, INC",
      "PRODUCTION_DATE": "09\/16\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VALIUM INJ ROCHE 5MG\/ML",
      "CODE": 687,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "HOFFMANN-LA ROCHE LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FLUOROURACIL INJECTION",
      "CODE": 10015,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "SANDOZ CANADA INCORPORATED",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VALIUM",
      "CODE": 3178,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "SEARCHLIGHT PHARMA INC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VALIUM 10 TAB",
      "CODE": 3179,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "HOFFMANN-LA ROCHE LIMITED",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PROCYTOX VIAL 200MG",
      "CODE": 201,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROCYTOX VIAL 1000MG",
      "CODE": 202,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL IV AMPOULES",
      "CODE": 190,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL IM",
      "CODE": 197,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HONVOL AMPOULES 250MG",
      "CODE": 192,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRAVOL JUNIOR SUPPOSITORIES 50MG",
      "CODE": 194,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRAVOL SUPPOSITORIES",
      "CODE": 193,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/26\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OVOL DROPS",
      "CODE": 198,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "UNIVOL SUSPENSION",
      "CODE": 661,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ATASOL FORTE TAB 500MG",
      "CODE": 2064,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PROCYTOX TABLETS 50MG",
      "CODE": 200,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 877,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 878,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "AXXESS PHARMA INC.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 879,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "AXXESS PHARMA INC.",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HONVOL TABLETS 100MG",
      "CODE": 196,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "02\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL TABLETS",
      "CODE": 3944,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OVOL TABLETS 40MG CHEWABLE",
      "CODE": 199,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DIOVOL TABLETS",
      "CODE": 660,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MOBENOL TABLETS 500MG",
      "CODE": 195,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PARAFFINOL",
      "CODE": 26,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "INGRAM AND BELL INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "01\/26\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MINOCIN CAP 100MG",
      "CODE": 1104,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ACHROMYCIN V CAP 250MG",
      "CODE": 852,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT R CRM 0.1%",
      "CODE": 1468,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT C CRM 0.5%",
      "CODE": 1467,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "01\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARTANE ELX 2MG\/5ML",
      "CODE": 855,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "02\/08\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FOLVITE INJ 5MG\/ML",
      "CODE": 1787,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT INJ INTRALESIONAL 25MG\/ML",
      "CODE": 862,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "01\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT FORTE INJ 40MG\/ML",
      "CODE": 861,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT ORAL DPS 100000IU\/ML",
      "CODE": 858,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT SYR 2MG\/5ML",
      "CODE": 573,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METHOTREXATE TAB 2.5MG",
      "CODE": 2104,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AMINOPHYLLINE TAB 0.1GM",
      "CODE": 263,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "01\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEMPOSIL TAB 50MG",
      "CODE": 1509,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "FOLVITE TAB 5MG",
      "CODE": 854,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT ORL TAB 500000UNIT",
      "CODE": 859,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LEDERCILLIN VK TAB 400000UNIT",
      "CODE": 727,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT TAB 2MG",
      "CODE": 264,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT TAB 4MG",
      "CODE": 265,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARTANE TAB 2MG",
      "CODE": 458,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARTANE TAB 5MG",
      "CODE": 853,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT VAG TAB 100000UNIT",
      "CODE": 860,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AUREOMYCIN ONT OPH 1%",
      "CODE": 499,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ACHROMYCIN ONT OPH 1%",
      "CODE": 182,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AUREOMYCIN ONT 3%",
      "CODE": 913,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM CAP 60MG",
      "CODE": 1665,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "10\/01\/2023",
      "EXPIRATION_DATE": "02\/15\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM PULVULE 222 0.2GM",
      "CODE": 18,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ILOSONE 250MG PULVULE 375",
      "CODE": 645,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/26\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AVENTYL",
      "CODE": 15,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "AA PHARMA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AVENTYL",
      "CODE": 16,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "AA PHARMA INC",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SECONAL SODIUM PULVULE 240 0.1GM",
      "CODE": 10,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM 500MG",
      "CODE": 17,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "03\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEFLIN NEUTRAL INJ 1GM",
      "CODE": 2264,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GLUCAGON AMPOULE 666 1MG",
      "CODE": 219,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ELI LILLY AND COMPANY LIMITED",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOTYCIN GLUCEPTATE IV AMPOULE 646 1GM",
      "CODE": 220,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "STERILE VANCOMYCIN HYDROCHLORIDE, USP",
      "CODE": 221,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "PHARMACEUTICAL PARTNERS OF CANADA INC",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VELBE 1MG\/ML",
      "CODE": 5,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOSONE LIQUID 125MG\/5ML",
      "CODE": 1185,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/11\/2023",
      "EXPIRATION_DATE": "03\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "KEFLEX",
      "CODE": 1184,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DIMELOR TABLET 1843 500MG",
      "CODE": 13,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "03\/15\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ERGOTRATE MALEATE TABLET 1572 0.2MG",
      "CODE": 12,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TAPAZOLE",
      "CODE": 9,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "V CILLIN K 1831 TABLET 250MG",
      "CODE": 6,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOTYCIN CRYST OP ONT 0.5% 52",
      "CODE": 11,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "INDOCID CAP 25MG",
      "CODE": 246,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/28\/2023",
      "EXPIRATION_DATE": "01\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "INDOCID CAP 50MG",
      "CODE": 900,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CUPRIMINE",
      "CODE": 287,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "BAUSCH HEALTH, CANADA INC.",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MUSTARGEN",
      "CODE": 5644,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "LUNDBECK PHARMACEUTICALS LLC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "03\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "COGENTIN INJ 1MG\/ML",
      "CODE": 280,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALDOMET ESTER HCL INJ",
      "CODE": 1867,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DECADRON PHOSPHATE EYE EAR SOL 0.1%",
      "CODE": 285,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "INDOCID SUP 100MG",
      "CODE": 1199,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTONE SUS 50MG\/ML",
      "CODE": 282,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/23\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELAVIL PAMOATE SYR 10MG\/5ML",
      "CODE": 741,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "01\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PERIACTIN SYR 2MG\/5ML",
      "CODE": 248,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 10MG",
      "CODE": 239,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 25MG",
      "CODE": 240,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "09\/01\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 50MG",
      "CODE": 241,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "COGENTIN TAB 2MG",
      "CODE": 281,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CORTONE TAB 5MG",
      "CODE": 283,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTONE TAB 25MG",
      "CODE": 284,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PERIACTIN TAB 4MG",
      "CODE": 251,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DECADRON TAB 0.5MG",
      "CODE": 286,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/08\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "EDECRIN TAB 50MG",
      "CODE": 616,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "01\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HYDRODIURIL TAB 25MG",
      "CODE": 242,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/30\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HYDRODIURIL TAB 50MG",
      "CODE": 243,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 125MG",
      "CODE": 1197,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 250MG",
      "CODE": 277,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "02\/17\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 500MG",
      "CODE": 1198,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BENEMID TAB 500MG",
      "CODE": 279,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HALDOL INJECTION 5MG\/ML",
      "CODE": 743,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "MCNEIL PHARMACEUTICAL, DIVISION OF ORTHO-MCNEIL INC.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FERINSOL DROPS",
      "CODE": 1170,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "MEAD JOHNSON NUTRITIONALS",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CLOMID 50MG",
      "CODE": 547,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "MERRELL PHARMS INC., DIVISION OF MERRELL DOW (CAN)",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NADOPEN V 200",
      "CODE": 1512,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LIOH INC.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "02\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NADOPEN V TAB 500000IU",
      "CODE": 1653,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LIOH INC.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO CODEMA 25MG",
      "CODE": 29,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "08\/28\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO CODEMA 50MG",
      "CODE": 28,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "02\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO MENS TAB",
      "CODE": 5366,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-AMPICILLIN",
      "CODE": 1125,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-AMPICILLIN",
      "CODE": 1124,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/12\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-CHLORHYDRATE CAP 500MG",
      "CODE": 892,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-CHLOROCAP CAP 250MG",
      "CODE": 1296,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 5MG",
      "CODE": 884,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 10MG",
      "CODE": 652,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/19\/2023",
      "EXPIRATION_DATE": "03\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 25MG",
      "CODE": 883,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RYTHRO ESTOLATE CAP 250MG",
      "CODE": 881,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/16\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PENTOBARB 100MG",
      "CODE": 581,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-QUININE",
      "CODE": 651,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-QUININE",
      "CODE": 290,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "03\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-SECOBARB 100MG",
      "CODE": 582,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TETRA 250MG",
      "CODE": 501,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VITAMIN A CAP 25000IU",
      "CODE": 502,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VITAMIN A CAP 50000IU",
      "CODE": 503,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-AMPICILLIN SUS 125MG\/5ML",
      "CODE": 1155,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "02\/12\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-AMPICILLIN SUS 250MG\/5ML",
      "CODE": 1154,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RYTHRO ESTOLATE SUSPENSION",
      "CODE": 901,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PEN-VK 500 TAB",
      "CODE": 295,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-CHLOROQUINE",
      "CODE": 682,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-PHENIRAM",
      "CODE": 579,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-CHLORPROMAZINE 200MG",
      "CODE": 882,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-PROPAMIDE 250MG",
      "CODE": 779,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/14\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-DIGOXIN TAB 0.25MG",
      "CODE": 1438,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-DIMENATE",
      "CODE": 577,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TRAVEL ON TAB 50MG",
      "CODE": 2812,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/01\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FUMAR 200MG",
      "CODE": 294,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FOLACID 5MG",
      "CODE": 578,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-HYDROCHLOROTHIAZIDE",
      "CODE": 778,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-HYDROCHLOROTHIAZIDE",
      "CODE": 812,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 10MG",
      "CODE": 1031,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "02\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 25MG",
      "CODE": 1032,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 50MG",
      "CODE": 1030,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-MEPRO 200MG",
      "CODE": 506,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-MEPRO 400MG",
      "CODE": 505,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-NIDAZOL TAB 250MG",
      "CODE": 1033,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FURAN TAB 50MG",
      "CODE": 1298,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FURAN 100MG",
      "CODE": 504,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-BUTAZONE TAB 100MG",
      "CODE": 2563,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PREDNISOLONE 5MG",
      "CODE": 500,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "03\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-PREDNISONE",
      "CODE": 507,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-QUINIDIN 200MG",
      "CODE": 296,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RESERPINE TAB 0.25MG",
      "CODE": 814,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-SOXAZOLE 500MG",
      "CODE": 580,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-TETRA 250MG",
      "CODE": 291,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-BUTAMIDE 500MG",
      "CODE": 683,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-FLURAZINE TAB 1MG",
      "CODE": 1302,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 2MG",
      "CODE": 1303,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "02\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 5MG",
      "CODE": 1304,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 10MG",
      "CODE": 1305,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-HEXIDYL 2MG",
      "CODE": 688,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/11\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-HEXIDYL 5MG",
      "CODE": 496,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "03\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FERROSULFA TAB 300MG(FCT)",
      "CODE": 11222,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTROSYN INJ 0.25MG",
      "CODE": 1954,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "AMPHASTAR PHARMACEUTICALS, INC.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DECA DURABOLIN INJ 50MG\/ML",
      "CODE": 1640,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ORGANON CANADA LTD LTEE",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ORTHO-NOVUM 1\/50 TABLETS (21 DAY)",
      "CODE": 1853,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "JANSSEN INC",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "02\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DILANTIN",
      "CODE": 1036,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "BGP PHARMA ULC",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DILANTIN",
      "CODE": 1037,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "BGP PHARMA ULC",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ZARONTIN",
      "CODE": 771,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "SEARCHLIGHT PHARMA INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CELONTIN CAP 300MG",
      "CODE": 763,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ERFA CANADA 2012 INC",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUININE SULFATE CAP 200MG",
      "CODE": 1085,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUININE SULFATE CAP 300MG",
      "CODE": 770,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "THROMBOSTAT 1000UNITS",
      "CODE": 1047,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 0.625MG",
      "CODE": 544,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "03\/15\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 1.25MG",
      "CODE": 545,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 2.5MG",
      "CODE": 546,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "03\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE TAB 125MG",
      "CODE": 91,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE PRIMIDONE TABLETS 250MG",
      "CODE": 1017,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "AYERST VETERINARY LABORATORIES",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE TAB 250MG",
      "CODE": 3067,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RADIOSTOL CAP 50000IU",
      "CODE": 110,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPADERM CREAM 0.025%",
      "CODE": 1018,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTACYL GRANULES 2.0GM",
      "CODE": 106,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYLNITRITE GLASS CAP 5MIN",
      "CODE": 108,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RADIOSTOL SOLUTION 100000IU\/ML",
      "CODE": 109,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/30\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTACYL SUSP 0.6GM\/5ML",
      "CODE": 105,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CARBACHOL TAB 2MG",
      "CODE": 107,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "STILBOESTROL TAB 0.1MG",
      "CODE": 111,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "STILBOESTROL TAB 0.5MG",
      "CODE": 112,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALUPENT LIQ 50MG\/ML",
      "CODE": 1551,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DULCOLAX",
      "CODE": 1554,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DULCOLAX",
      "CODE": 1555,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "SANOFI CONSUMER HEALTH INC",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALUPENT TAB 20MG",
      "CODE": 1550,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/12\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN FOR INJECTION 250MG",
      "CODE": 939,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 500MG",
      "CODE": 894,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 1GM",
      "CODE": 895,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 2000MG",
      "CODE": 903,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "04\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEMADRIN ELX",
      "CODE": 964,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AEROSPORIN STERILE POWDER",
      "CODE": 951,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MARZINE INJ 50MG\/ML",
      "CODE": 8965,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LANOXIN INJ 0.05MG\/ML PEDIATRIC",
      "CODE": 1411,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LANOXIN INJ 0.25MG\/ML",
      "CODE": 1410,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VASOXYL INJ 20MG\/ML",
      "CODE": 963,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SUDAFED SYR 30MG\/5ML",
      "CODE": 962,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "BURROUGHS WELLCOME INC.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ZYLOPRIM 100",
      "CODE": 1187,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "IMURAN",
      "CODE": 1192,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "03\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MYLERAN",
      "CODE": 959,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LEUKERAN",
      "CODE": 1193,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LANOXIN TAB 0.25MG",
      "CODE": 1481,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALKERAN",
      "CODE": 1195,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PURINETHOL",
      "CODE": 960,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEMADRIN TAB 5MG",
      "CODE": 958,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SUDAFED TAB 60MG",
      "CODE": 961,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "BURROUGHS WELLCOME INC.",
      "PRODUCTION_DATE": "09\/26\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DARAPRIM",
      "CODE": 1116,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "AMEDRA PHARMACEUTICALS LLC",
      "PRODUCTION_DATE": "08\/23\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUINIDINE SULFATE TAB 200MG",
      "CODE": 1194,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "POLYSPORIN TOPICAL FIRST AID ANTIBIOTIC OINTMENT",
      "CODE": 1188,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LOCACORTEN .03%",
      "CODE": 559,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/11\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VIOFORM 3%",
      "CODE": 807,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "02\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ROGITINE 5MG\/VIAL",
      "CODE": 802,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ISMELIN 25MG",
      "CODE": 806,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "CIBA PHARMACEUTICALS, CIBA-GEIGY CANADA LTD.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 10MG",
      "CODE": 119,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "03\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 25MG",
      "CODE": 804,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 50MG",
      "CODE": 805,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RITALIN 10MG",
      "CODE": 800,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RITALIN 20MG",
      "CODE": 801,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METANDREN 10MG",
      "CODE": 13696,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METANDREN 25MG",
      "CODE": 13363,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SERPASIL 0.25MG",
      "CODE": 803,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIOFORM 3%",
      "CODE": 808,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OESTRILIN CREME VAGINALE 1MG",
      "CODE": 653,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RUBION 1000",
      "CODE": 680,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "02\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OESTRILIN CONES VAGINAUX",
      "CODE": 125,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "01\/12\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CHOLOXIN TABLET 4MG",
      "CODE": 104,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "BOOTS PHARMACEUTICALS LTD.",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "OSTOFORTE",
      "CODE": 161,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "MERCK CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LERITINE INJ 25MG\/ML",
      "CODE": 155,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "01\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PAPAVERINE HYDROCHLORIDE INJECTION USP",
      "CODE": 160,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "SANDOZ CANADA INCORPORATED",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MEGACILLIN 500 SUS",
      "CODE": 152,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LERITINE TABLETS 25MG",
      "CODE": 154,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "642 TAB",
      "CODE": 662,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPYL-THYRACIL",
      "CODE": 158,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/01\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPYL-THYRACIL",
      "CODE": 159,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "WARFILONE TAB 5MG",
      "CODE": 163,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTROPHEN 325MG TABLETS",
      "CODE": 157,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTROPHEN ECT 650MG",
      "CODE": 468,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SINTROM",
      "CODE": 1118,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SINTROM",
      "CODE": 1084,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEGRETOL",
      "CODE": 777,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/19\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HYGROTON 50MG",
      "CODE": 1119,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PERTOFRANE 25MG",
      "CODE": 1098,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 10MG",
      "CODE": 164,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "10\/01\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 25MG",
      "CODE": 2038,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 50MG",
      "CODE": 1099,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ANTURAN 100MG",
      "CODE": 1149,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ANTURAN 200MG",
      "CODE": 1120,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 CRM 0.05%",
      "CODE": 170,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE CRM 0.1%",
      "CODE": 169,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "01\/30\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 LOT 0.05%",
      "CODE": 824,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE LOT 0.1%",
      "CODE": 171,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNESOL EYE AND EAR DROPS",
      "CODE": 497,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNESOL RETENTION ENEMAS",
      "CODE": 167,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 125MG",
      "CODE": 179,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/01\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 250MG",
      "CODE": 180,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 500MG",
      "CODE": 181,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 50MCG",
      "CODE": 176,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 100MCG",
      "CODE": 177,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 200MCG",
      "CODE": 185,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 300MCG",
      "CODE": 178,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BACITRACIN ONT 500UNIT\/GM",
      "CODE": 165,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 ONT 0.05%",
      "CODE": 173,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE ONT 0.1%",
      "CODE": 172,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SURFAK  240MG",
      "CODE": 865,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "03\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "REVERIN 275MG",
      "CODE": 3,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LASIX TABS 40 MG",
      "CODE": 1083,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DIABETA 5MG",
      "CODE": 1095,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ORINASE 0.5GM",
      "CODE": 2,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ORINASE 1GM",
      "CODE": 4,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "02\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DALMANE",
      "CODE": 4697,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "VALEANT CANADA LP \/ VALEANT CANADA S.E.C.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DALMANE",
      "CODE": 1466,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "VALEANT CANADA LP \/ VALEANT CANADA S.E.C.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MATULANE",
      "CODE": 938,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "LEADIANT BIOSCIENCES, INC",
      "PRODUCTION_DATE": "09\/16\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VALIUM INJ ROCHE 5MG\/ML",
      "CODE": 687,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "HOFFMANN-LA ROCHE LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FLUOROURACIL INJECTION",
      "CODE": 10015,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "SANDOZ CANADA INCORPORATED",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VALIUM",
      "CODE": 3178,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "SEARCHLIGHT PHARMA INC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VALIUM 10 TAB",
      "CODE": 3179,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "HOFFMANN-LA ROCHE LIMITED",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PROCYTOX VIAL 200MG",
      "CODE": 201,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROCYTOX VIAL 1000MG",
      "CODE": 202,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL IV AMPOULES",
      "CODE": 190,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL IM",
      "CODE": 197,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HONVOL AMPOULES 250MG",
      "CODE": 192,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRAVOL JUNIOR SUPPOSITORIES 50MG",
      "CODE": 194,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRAVOL SUPPOSITORIES",
      "CODE": 193,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/26\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OVOL DROPS",
      "CODE": 198,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "UNIVOL SUSPENSION",
      "CODE": 661,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ATASOL FORTE TAB 500MG",
      "CODE": 2064,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PROCYTOX TABLETS 50MG",
      "CODE": 200,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 877,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 878,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "AXXESS PHARMA INC.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 879,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "AXXESS PHARMA INC.",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HONVOL TABLETS 100MG",
      "CODE": 196,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "02\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL TABLETS",
      "CODE": 3944,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OVOL TABLETS 40MG CHEWABLE",
      "CODE": 199,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DIOVOL TABLETS",
      "CODE": 660,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MOBENOL TABLETS 500MG",
      "CODE": 195,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PARAFFINOL",
      "CODE": 26,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "INGRAM AND BELL INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "01\/26\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MINOCIN CAP 100MG",
      "CODE": 1104,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ACHROMYCIN V CAP 250MG",
      "CODE": 852,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT R CRM 0.1%",
      "CODE": 1468,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT C CRM 0.5%",
      "CODE": 1467,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "01\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARTANE ELX 2MG\/5ML",
      "CODE": 855,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "02\/08\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FOLVITE INJ 5MG\/ML",
      "CODE": 1787,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT INJ INTRALESIONAL 25MG\/ML",
      "CODE": 862,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "01\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT FORTE INJ 40MG\/ML",
      "CODE": 861,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT ORAL DPS 100000IU\/ML",
      "CODE": 858,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT SYR 2MG\/5ML",
      "CODE": 573,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METHOTREXATE TAB 2.5MG",
      "CODE": 2104,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AMINOPHYLLINE TAB 0.1GM",
      "CODE": 263,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "01\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEMPOSIL TAB 50MG",
      "CODE": 1509,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "FOLVITE TAB 5MG",
      "CODE": 854,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT ORL TAB 500000UNIT",
      "CODE": 859,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LEDERCILLIN VK TAB 400000UNIT",
      "CODE": 727,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT TAB 2MG",
      "CODE": 264,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT TAB 4MG",
      "CODE": 265,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARTANE TAB 2MG",
      "CODE": 458,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARTANE TAB 5MG",
      "CODE": 853,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT VAG TAB 100000UNIT",
      "CODE": 860,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AUREOMYCIN ONT OPH 1%",
      "CODE": 499,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ACHROMYCIN ONT OPH 1%",
      "CODE": 182,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AUREOMYCIN ONT 3%",
      "CODE": 913,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM CAP 60MG",
      "CODE": 1665,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "10\/01\/2023",
      "EXPIRATION_DATE": "02\/15\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM PULVULE 222 0.2GM",
      "CODE": 18,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ILOSONE 250MG PULVULE 375",
      "CODE": 645,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/26\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AVENTYL",
      "CODE": 15,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "AA PHARMA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AVENTYL",
      "CODE": 16,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "AA PHARMA INC",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SECONAL SODIUM PULVULE 240 0.1GM",
      "CODE": 10,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM 500MG",
      "CODE": 17,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "03\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEFLIN NEUTRAL INJ 1GM",
      "CODE": 2264,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GLUCAGON AMPOULE 666 1MG",
      "CODE": 219,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ELI LILLY AND COMPANY LIMITED",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOTYCIN GLUCEPTATE IV AMPOULE 646 1GM",
      "CODE": 220,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "STERILE VANCOMYCIN HYDROCHLORIDE, USP",
      "CODE": 221,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "PHARMACEUTICAL PARTNERS OF CANADA INC",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VELBE 1MG\/ML",
      "CODE": 5,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOSONE LIQUID 125MG\/5ML",
      "CODE": 1185,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/11\/2023",
      "EXPIRATION_DATE": "03\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "KEFLEX",
      "CODE": 1184,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DIMELOR TABLET 1843 500MG",
      "CODE": 13,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "03\/15\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ERGOTRATE MALEATE TABLET 1572 0.2MG",
      "CODE": 12,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TAPAZOLE",
      "CODE": 9,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "V CILLIN K 1831 TABLET 250MG",
      "CODE": 6,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOTYCIN CRYST OP ONT 0.5% 52",
      "CODE": 11,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "INDOCID CAP 25MG",
      "CODE": 246,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/28\/2023",
      "EXPIRATION_DATE": "01\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "INDOCID CAP 50MG",
      "CODE": 900,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CUPRIMINE",
      "CODE": 287,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "BAUSCH HEALTH, CANADA INC.",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MUSTARGEN",
      "CODE": 5644,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "LUNDBECK PHARMACEUTICALS LLC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "03\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "COGENTIN INJ 1MG\/ML",
      "CODE": 280,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALDOMET ESTER HCL INJ",
      "CODE": 1867,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DECADRON PHOSPHATE EYE EAR SOL 0.1%",
      "CODE": 285,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "INDOCID SUP 100MG",
      "CODE": 1199,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTONE SUS 50MG\/ML",
      "CODE": 282,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/23\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELAVIL PAMOATE SYR 10MG\/5ML",
      "CODE": 741,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "01\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PERIACTIN SYR 2MG\/5ML",
      "CODE": 248,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 10MG",
      "CODE": 239,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 25MG",
      "CODE": 240,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "09\/01\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 50MG",
      "CODE": 241,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "COGENTIN TAB 2MG",
      "CODE": 281,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CORTONE TAB 5MG",
      "CODE": 283,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTONE TAB 25MG",
      "CODE": 284,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PERIACTIN TAB 4MG",
      "CODE": 251,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DECADRON TAB 0.5MG",
      "CODE": 286,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/08\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "EDECRIN TAB 50MG",
      "CODE": 616,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "01\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HYDRODIURIL TAB 25MG",
      "CODE": 242,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/30\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HYDRODIURIL TAB 50MG",
      "CODE": 243,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 125MG",
      "CODE": 1197,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 250MG",
      "CODE": 277,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "02\/17\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 500MG",
      "CODE": 1198,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BENEMID TAB 500MG",
      "CODE": 279,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HALDOL INJECTION 5MG\/ML",
      "CODE": 743,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "MCNEIL PHARMACEUTICAL, DIVISION OF ORTHO-MCNEIL INC.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FERINSOL DROPS",
      "CODE": 1170,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "MEAD JOHNSON NUTRITIONALS",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CLOMID 50MG",
      "CODE": 547,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "MERRELL PHARMS INC., DIVISION OF MERRELL DOW (CAN)",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NADOPEN V 200",
      "CODE": 1512,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LIOH INC.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "02\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NADOPEN V TAB 500000IU",
      "CODE": 1653,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LIOH INC.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO CODEMA 25MG",
      "CODE": 29,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "08\/28\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO CODEMA 50MG",
      "CODE": 28,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "02\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO MENS TAB",
      "CODE": 5366,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-AMPICILLIN",
      "CODE": 1125,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-AMPICILLIN",
      "CODE": 1124,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/12\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-CHLORHYDRATE CAP 500MG",
      "CODE": 892,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-CHLOROCAP CAP 250MG",
      "CODE": 1296,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 5MG",
      "CODE": 884,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 10MG",
      "CODE": 652,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/19\/2023",
      "EXPIRATION_DATE": "03\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 25MG",
      "CODE": 883,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RYTHRO ESTOLATE CAP 250MG",
      "CODE": 881,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/16\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PENTOBARB 100MG",
      "CODE": 581,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-QUININE",
      "CODE": 651,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-QUININE",
      "CODE": 290,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "03\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-SECOBARB 100MG",
      "CODE": 582,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TETRA 250MG",
      "CODE": 501,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VITAMIN A CAP 25000IU",
      "CODE": 502,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VITAMIN A CAP 50000IU",
      "CODE": 503,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-AMPICILLIN SUS 125MG\/5ML",
      "CODE": 1155,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "02\/12\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-AMPICILLIN SUS 250MG\/5ML",
      "CODE": 1154,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RYTHRO ESTOLATE SUSPENSION",
      "CODE": 901,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PEN-VK 500 TAB",
      "CODE": 295,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-CHLOROQUINE",
      "CODE": 682,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-PHENIRAM",
      "CODE": 579,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-CHLORPROMAZINE 200MG",
      "CODE": 882,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-PROPAMIDE 250MG",
      "CODE": 779,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/14\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-DIGOXIN TAB 0.25MG",
      "CODE": 1438,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-DIMENATE",
      "CODE": 577,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TRAVEL ON TAB 50MG",
      "CODE": 2812,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/01\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FUMAR 200MG",
      "CODE": 294,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FOLACID 5MG",
      "CODE": 578,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-HYDROCHLOROTHIAZIDE",
      "CODE": 778,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-HYDROCHLOROTHIAZIDE",
      "CODE": 812,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 10MG",
      "CODE": 1031,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "02\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 25MG",
      "CODE": 1032,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 50MG",
      "CODE": 1030,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-MEPRO 200MG",
      "CODE": 506,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-MEPRO 400MG",
      "CODE": 505,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-NIDAZOL TAB 250MG",
      "CODE": 1033,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FURAN TAB 50MG",
      "CODE": 1298,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FURAN 100MG",
      "CODE": 504,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-BUTAZONE TAB 100MG",
      "CODE": 2563,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PREDNISOLONE 5MG",
      "CODE": 500,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "03\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-PREDNISONE",
      "CODE": 507,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-QUINIDIN 200MG",
      "CODE": 296,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RESERPINE TAB 0.25MG",
      "CODE": 814,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-SOXAZOLE 500MG",
      "CODE": 580,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-TETRA 250MG",
      "CODE": 291,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-BUTAMIDE 500MG",
      "CODE": 683,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-FLURAZINE TAB 1MG",
      "CODE": 1302,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 2MG",
      "CODE": 1303,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "02\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 5MG",
      "CODE": 1304,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 10MG",
      "CODE": 1305,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-HEXIDYL 2MG",
      "CODE": 688,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/11\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-HEXIDYL 5MG",
      "CODE": 496,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "03\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FERROSULFA TAB 300MG(FCT)",
      "CODE": 11222,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTROSYN INJ 0.25MG",
      "CODE": 1954,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "AMPHASTAR PHARMACEUTICALS, INC.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DECA DURABOLIN INJ 50MG\/ML",
      "CODE": 1640,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ORGANON CANADA LTD LTEE",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ORTHO-NOVUM 1\/50 TABLETS (21 DAY)",
      "CODE": 1853,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "JANSSEN INC",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "02\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DILANTIN",
      "CODE": 1036,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "BGP PHARMA ULC",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DILANTIN",
      "CODE": 1037,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "BGP PHARMA ULC",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ZARONTIN",
      "CODE": 771,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "SEARCHLIGHT PHARMA INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CELONTIN CAP 300MG",
      "CODE": 763,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ERFA CANADA 2012 INC",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUININE SULFATE CAP 200MG",
      "CODE": 1085,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUININE SULFATE CAP 300MG",
      "CODE": 770,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "THROMBOSTAT 1000UNITS",
      "CODE": 1047,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 0.625MG",
      "CODE": 544,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "03\/15\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 1.25MG",
      "CODE": 545,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PREMARIN TABLETS 2.5MG",
      "CODE": 546,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "03\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE TAB 125MG",
      "CODE": 91,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE PRIMIDONE TABLETS 250MG",
      "CODE": 1017,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "AYERST VETERINARY LABORATORIES",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MYSOLINE TAB 250MG",
      "CODE": 3067,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "AYERST LABORATORIES",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RADIOSTOL CAP 50000IU",
      "CODE": 110,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPADERM CREAM 0.025%",
      "CODE": 1018,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTACYL GRANULES 2.0GM",
      "CODE": 106,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYLNITRITE GLASS CAP 5MIN",
      "CODE": 108,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RADIOSTOL SOLUTION 100000IU\/ML",
      "CODE": 109,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/30\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTACYL SUSP 0.6GM\/5ML",
      "CODE": 105,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CARBACHOL TAB 2MG",
      "CODE": 107,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "STILBOESTROL TAB 0.1MG",
      "CODE": 111,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "STILBOESTROL TAB 0.5MG",
      "CODE": 112,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ALLEN & HANBURYS A GLAXO CANADA LTD. CO.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALUPENT LIQ 50MG\/ML",
      "CODE": 1551,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DULCOLAX",
      "CODE": 1554,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DULCOLAX",
      "CODE": 1555,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "SANOFI CONSUMER HEALTH INC",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALUPENT TAB 20MG",
      "CODE": 1550,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "BOEHRINGER INGELHEIM (CANADA) LTD LTEE",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/12\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN FOR INJECTION 250MG",
      "CODE": 939,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 500MG",
      "CODE": 894,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 1GM",
      "CODE": 895,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMPICIN INJ 2000MG",
      "CODE": 903,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "BRISTOL LABS DIVISION OF BRISTOL-MYERS SQUIBB",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "04\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEMADRIN ELX",
      "CODE": 964,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AEROSPORIN STERILE POWDER",
      "CODE": 951,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MARZINE INJ 50MG\/ML",
      "CODE": 8965,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LANOXIN INJ 0.05MG\/ML PEDIATRIC",
      "CODE": 1411,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LANOXIN INJ 0.25MG\/ML",
      "CODE": 1410,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VASOXYL INJ 20MG\/ML",
      "CODE": 963,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SUDAFED SYR 30MG\/5ML",
      "CODE": 962,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "BURROUGHS WELLCOME INC.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ZYLOPRIM 100",
      "CODE": 1187,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "IMURAN",
      "CODE": 1192,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "03\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MYLERAN",
      "CODE": 959,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LEUKERAN",
      "CODE": 1193,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LANOXIN TAB 0.25MG",
      "CODE": 1481,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALKERAN",
      "CODE": 1195,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "ASPEN PHARMACARE CANADA INC.",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PURINETHOL",
      "CODE": 960,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEMADRIN TAB 5MG",
      "CODE": 958,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXOSMITHKLINE INC",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SUDAFED TAB 60MG",
      "CODE": 961,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "BURROUGHS WELLCOME INC.",
      "PRODUCTION_DATE": "09\/26\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DARAPRIM",
      "CODE": 1116,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "AMEDRA PHARMACEUTICALS LLC",
      "PRODUCTION_DATE": "08\/23\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUINIDINE SULFATE TAB 200MG",
      "CODE": 1194,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "POLYSPORIN TOPICAL FIRST AID ANTIBIOTIC OINTMENT",
      "CODE": 1188,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "GLAXO WELLCOME INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "LOCACORTEN .03%",
      "CODE": 559,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/11\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VIOFORM 3%",
      "CODE": 807,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "02\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ROGITINE 5MG\/VIAL",
      "CODE": 802,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ISMELIN 25MG",
      "CODE": 806,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "CIBA PHARMACEUTICALS, CIBA-GEIGY CANADA LTD.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 10MG",
      "CODE": 119,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "03\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 25MG",
      "CODE": 804,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "APRESOLINE TABLETS, 50MG",
      "CODE": 805,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "STERIMAX INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RITALIN 10MG",
      "CODE": 800,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RITALIN 20MG",
      "CODE": 801,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METANDREN 10MG",
      "CODE": 13696,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METANDREN 25MG",
      "CODE": 13363,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SERPASIL 0.25MG",
      "CODE": 803,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIOFORM 3%",
      "CODE": 808,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OESTRILIN CREME VAGINALE 1MG",
      "CODE": 653,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "RUBION 1000",
      "CODE": 680,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "02\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OESTRILIN CONES VAGINAUX",
      "CODE": 125,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "DESBERGERS LTƒE, DIVISION OF TECHNILAB INC.",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "01\/12\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CHOLOXIN TABLET 4MG",
      "CODE": 104,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "BOOTS PHARMACEUTICALS LTD.",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "OSTOFORTE",
      "CODE": 161,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "MERCK CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LERITINE INJ 25MG\/ML",
      "CODE": 155,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "01\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PAPAVERINE HYDROCHLORIDE INJECTION USP",
      "CODE": 160,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "SANDOZ CANADA INCORPORATED",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MEGACILLIN 500 SUS",
      "CODE": 152,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LERITINE TABLETS 25MG",
      "CODE": 154,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "642 TAB",
      "CODE": 662,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPYL-THYRACIL",
      "CODE": 158,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/01\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROPYL-THYRACIL",
      "CODE": 159,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "WARFILONE TAB 5MG",
      "CODE": 163,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTROPHEN 325MG TABLETS",
      "CODE": 157,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ENTROPHEN ECT 650MG",
      "CODE": 468,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SINTROM",
      "CODE": 1118,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SINTROM",
      "CODE": 1084,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEGRETOL",
      "CODE": 777,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/19\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HYGROTON 50MG",
      "CODE": 1119,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PERTOFRANE 25MG",
      "CODE": 1098,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 10MG",
      "CODE": 164,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "10\/01\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 25MG",
      "CODE": 2038,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TOFRANIL 50MG",
      "CODE": 1099,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ANTURAN 100MG",
      "CODE": 1149,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ANTURAN 200MG",
      "CODE": 1120,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVARTIS PHARMACEUTICALS CANADA INC",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 CRM 0.05%",
      "CODE": 170,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE CRM 0.1%",
      "CODE": 169,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "01\/30\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 LOT 0.05%",
      "CODE": 824,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE LOT 0.1%",
      "CODE": 171,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNESOL EYE AND EAR DROPS",
      "CODE": 497,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNESOL RETENTION ENEMAS",
      "CODE": 167,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 125MG",
      "CODE": 179,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/01\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 250MG",
      "CODE": 180,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRISOVIN FP TAB 500MG",
      "CODE": 181,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 50MCG",
      "CODE": 176,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 100MCG",
      "CODE": 177,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 200MCG",
      "CODE": 185,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELTROXIN TAB 300MCG",
      "CODE": 178,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BACITRACIN ONT 500UNIT\/GM",
      "CODE": 165,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "BETNOVATE 1\/2 ONT 0.05%",
      "CODE": 173,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BETNOVATE ONT 0.1%",
      "CODE": 172,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "GLAXO CANADA INC",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "SURFAK  240MG",
      "CODE": 865,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "03\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "REVERIN 275MG",
      "CODE": 3,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "03\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LASIX TABS 40 MG",
      "CODE": 1083,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DIABETA 5MG",
      "CODE": 1095,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ORINASE 0.5GM",
      "CODE": 2,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ORINASE 1GM",
      "CODE": 4,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "HOECHST CANADA INC.",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "02\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DALMANE",
      "CODE": 4697,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "VALEANT CANADA LP \/ VALEANT CANADA S.E.C.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DALMANE",
      "CODE": 1466,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "VALEANT CANADA LP \/ VALEANT CANADA S.E.C.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MATULANE",
      "CODE": 938,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "LEADIANT BIOSCIENCES, INC",
      "PRODUCTION_DATE": "09\/16\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VALIUM INJ ROCHE 5MG\/ML",
      "CODE": 687,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "HOFFMANN-LA ROCHE LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FLUOROURACIL INJECTION",
      "CODE": 10015,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "SANDOZ CANADA INCORPORATED",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VALIUM",
      "CODE": 3178,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "SEARCHLIGHT PHARMA INC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VALIUM 10 TAB",
      "CODE": 3179,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "HOFFMANN-LA ROCHE LIMITED",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PROCYTOX VIAL 200MG",
      "CODE": 201,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PROCYTOX VIAL 1000MG",
      "CODE": 202,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL IV AMPOULES",
      "CODE": 190,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL IM",
      "CODE": 197,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/29\/2023",
      "EXPIRATION_DATE": "03\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HONVOL AMPOULES 250MG",
      "CODE": 192,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRAVOL JUNIOR SUPPOSITORIES 50MG",
      "CODE": 194,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "GRAVOL SUPPOSITORIES",
      "CODE": 193,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/26\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OVOL DROPS",
      "CODE": 198,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "UNIVOL SUSPENSION",
      "CODE": 661,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ATASOL FORTE TAB 500MG",
      "CODE": 2064,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PROCYTOX TABLETS 50MG",
      "CODE": 200,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 877,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 878,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "AXXESS PHARMA INC.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "03\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VIVOL",
      "CODE": 879,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "AXXESS PHARMA INC.",
      "PRODUCTION_DATE": "08\/10\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HONVOL TABLETS 100MG",
      "CODE": 196,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "02\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GRAVOL TABLETS",
      "CODE": 3944,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "01\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "OVOL TABLETS 40MG CHEWABLE",
      "CODE": 199,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DIOVOL TABLETS",
      "CODE": 660,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "CHURCH & DWIGHT CANADA CORP",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MOBENOL TABLETS 500MG",
      "CODE": 195,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "CARTER-HORNER CORP.",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PARAFFINOL",
      "CODE": 26,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "INGRAM AND BELL INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "01\/26\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "MINOCIN CAP 100MG",
      "CODE": 1104,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ACHROMYCIN V CAP 250MG",
      "CODE": 852,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT R CRM 0.1%",
      "CODE": 1468,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT C CRM 0.5%",
      "CODE": 1467,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "01\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARTANE ELX 2MG\/5ML",
      "CODE": 855,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "02\/08\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FOLVITE INJ 5MG\/ML",
      "CODE": 1787,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT INJ INTRALESIONAL 25MG\/ML",
      "CODE": 862,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "01\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT FORTE INJ 40MG\/ML",
      "CODE": 861,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT ORAL DPS 100000IU\/ML",
      "CODE": 858,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT SYR 2MG\/5ML",
      "CODE": 573,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "METHOTREXATE TAB 2.5MG",
      "CODE": 2104,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AMINOPHYLLINE TAB 0.1GM",
      "CODE": 263,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "01\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEMPOSIL TAB 50MG",
      "CODE": 1509,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "FOLVITE TAB 5MG",
      "CODE": 854,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT ORL TAB 500000UNIT",
      "CODE": 859,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "LEDERCILLIN VK TAB 400000UNIT",
      "CODE": 727,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARISTOCORT TAB 2MG",
      "CODE": 264,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/25\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARISTOCORT TAB 4MG",
      "CODE": 265,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ARTANE TAB 2MG",
      "CODE": 458,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ARTANE TAB 5MG",
      "CODE": 853,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NILSTAT VAG TAB 100000UNIT",
      "CODE": 860,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "02\/14\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AUREOMYCIN ONT OPH 1%",
      "CODE": 499,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ACHROMYCIN ONT OPH 1%",
      "CODE": 182,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AUREOMYCIN ONT 3%",
      "CODE": 913,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "LEDERLE CYANAMID CANADA INC.",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM CAP 60MG",
      "CODE": 1665,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "10\/01\/2023",
      "EXPIRATION_DATE": "02\/15\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM PULVULE 222 0.2GM",
      "CODE": 18,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ILOSONE 250MG PULVULE 375",
      "CODE": 645,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/26\/2023",
      "EXPIRATION_DATE": "02\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AVENTYL",
      "CODE": 15,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "AA PHARMA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/31\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "AVENTYL",
      "CODE": 16,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "AA PHARMA INC",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "SECONAL SODIUM PULVULE 240 0.1GM",
      "CODE": 10,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "AMYTAL SODIUM 500MG",
      "CODE": 17,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "03\/20\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "KEFLIN NEUTRAL INJ 1GM",
      "CODE": 2264,
      "UNIT_PRICE": 17,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "GLUCAGON AMPOULE 666 1MG",
      "CODE": 219,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "ELI LILLY AND COMPANY LIMITED",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOTYCIN GLUCEPTATE IV AMPOULE 646 1GM",
      "CODE": 220,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "STERILE VANCOMYCIN HYDROCHLORIDE, USP",
      "CODE": 221,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "PHARMACEUTICAL PARTNERS OF CANADA INC",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "02\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VELBE 1MG\/ML",
      "CODE": 5,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOSONE LIQUID 125MG\/5ML",
      "CODE": 1185,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/11\/2023",
      "EXPIRATION_DATE": "03\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "KEFLEX",
      "CODE": 1184,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PENDOPHARM DIVISION OF PHARMASCIENCE INC",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/19\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DIMELOR TABLET 1843 500MG",
      "CODE": 13,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/09\/2023",
      "EXPIRATION_DATE": "03\/15\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ERGOTRATE MALEATE TABLET 1572 0.2MG",
      "CODE": 12,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TAPAZOLE",
      "CODE": 9,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "PALADIN LABS INC.",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "V CILLIN K 1831 TABLET 250MG",
      "CODE": 6,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ILOTYCIN CRYST OP ONT 0.5% 52",
      "CODE": 11,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ELI LILLY CANADA INC",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "03\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "INDOCID CAP 25MG",
      "CODE": 246,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/28\/2023",
      "EXPIRATION_DATE": "01\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "INDOCID CAP 50MG",
      "CODE": 900,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CUPRIMINE",
      "CODE": 287,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "BAUSCH HEALTH, CANADA INC.",
      "PRODUCTION_DATE": "09\/27\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "MUSTARGEN",
      "CODE": 5644,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "LUNDBECK PHARMACEUTICALS LLC",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "03\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "COGENTIN INJ 1MG\/ML",
      "CODE": 280,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/07\/2023",
      "EXPIRATION_DATE": "01\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ALDOMET ESTER HCL INJ",
      "CODE": 1867,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "03\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DECADRON PHOSPHATE EYE EAR SOL 0.1%",
      "CODE": 285,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/17\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "INDOCID SUP 100MG",
      "CODE": 1199,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTONE SUS 50MG\/ML",
      "CODE": 282,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/23\/2023",
      "EXPIRATION_DATE": "03\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "ELAVIL PAMOATE SYR 10MG\/5ML",
      "CODE": 741,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "01\/25\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "PERIACTIN SYR 2MG\/5ML",
      "CODE": 248,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 10MG",
      "CODE": 239,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "08\/15\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 25MG",
      "CODE": 240,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "09\/01\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ELAVIL TABLET 50MG",
      "CODE": 241,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "1560678 ONTARIO INC.",
      "PRODUCTION_DATE": "08\/30\/2023",
      "EXPIRATION_DATE": "01\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "COGENTIN TAB 2MG",
      "CODE": 281,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/12\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CORTONE TAB 5MG",
      "CODE": 283,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/07\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTONE TAB 25MG",
      "CODE": 284,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "03\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "PERIACTIN TAB 4MG",
      "CODE": 251,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DECADRON TAB 0.5MG",
      "CODE": 286,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/08\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "EDECRIN TAB 50MG",
      "CODE": 616,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "01\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "HYDRODIURIL TAB 25MG",
      "CODE": 242,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/30\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HYDRODIURIL TAB 50MG",
      "CODE": 243,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 125MG",
      "CODE": 1197,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/31\/2023",
      "EXPIRATION_DATE": "01\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 250MG",
      "CODE": 277,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "02\/17\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ALDOMET TAB 500MG",
      "CODE": 1198,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "BENEMID TAB 500MG",
      "CODE": 279,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "MERCK FROSST CANADA & CIE, MERCK FROSST CANADA & CO.",
      "PRODUCTION_DATE": "09\/24\/2023",
      "EXPIRATION_DATE": "01\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "HALDOL INJECTION 5MG\/ML",
      "CODE": 743,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "MCNEIL PHARMACEUTICAL, DIVISION OF ORTHO-MCNEIL INC.",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "FERINSOL DROPS",
      "CODE": 1170,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "MEAD JOHNSON NUTRITIONALS",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CLOMID 50MG",
      "CODE": 547,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "MERRELL PHARMS INC., DIVISION OF MERRELL DOW (CAN)",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NADOPEN V 200",
      "CODE": 1512,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LIOH INC.",
      "PRODUCTION_DATE": "08\/22\/2023",
      "EXPIRATION_DATE": "02\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NADOPEN V TAB 500000IU",
      "CODE": 1653,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "LIOH INC.",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO CODEMA 25MG",
      "CODE": 29,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "08\/28\/2023",
      "EXPIRATION_DATE": "01\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO CODEMA 50MG",
      "CODE": 28,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "02\/20\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NEO MENS TAB",
      "CODE": 5366,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NEOLAB INC",
      "PRODUCTION_DATE": "09\/03\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-AMPICILLIN",
      "CODE": 1125,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "03\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-AMPICILLIN",
      "CODE": 1124,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/12\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-CHLORHYDRATE CAP 500MG",
      "CODE": 892,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-CHLOROCAP CAP 250MG",
      "CODE": 1296,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "01\/04\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 5MG",
      "CODE": 884,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/19\/2023",
      "EXPIRATION_DATE": "01\/09\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 10MG",
      "CODE": 652,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/19\/2023",
      "EXPIRATION_DATE": "03\/01\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-POXIDE 25MG",
      "CODE": 883,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/15\/2023",
      "EXPIRATION_DATE": "02\/04\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RYTHRO ESTOLATE CAP 250MG",
      "CODE": 881,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/16\/2023",
      "EXPIRATION_DATE": "02\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PENTOBARB 100MG",
      "CODE": 581,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-QUININE",
      "CODE": 651,
      "UNIT_PRICE": 13,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/10\/2023",
      "EXPIRATION_DATE": "01\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-QUININE",
      "CODE": 290,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "03\/31\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-SECOBARB 100MG",
      "CODE": 582,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/16\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TETRA 250MG",
      "CODE": 501,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/21\/2023",
      "EXPIRATION_DATE": "01\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "VITAMIN A CAP 25000IU",
      "CODE": 502,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/03\/2023",
      "EXPIRATION_DATE": "03\/10\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "VITAMIN A CAP 50000IU",
      "CODE": 503,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-AMPICILLIN SUS 125MG\/5ML",
      "CODE": 1155,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "02\/12\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-AMPICILLIN SUS 250MG\/5ML",
      "CODE": 1154,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "01\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RYTHRO ESTOLATE SUSPENSION",
      "CODE": 901,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/17\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PEN-VK 500 TAB",
      "CODE": 295,
      "UNIT_PRICE": 6,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/21\/2023",
      "EXPIRATION_DATE": "02\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-CHLOROQUINE",
      "CODE": 682,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-PHENIRAM",
      "CODE": 579,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "01\/07\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-CHLORPROMAZINE 200MG",
      "CODE": 882,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/05\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-PROPAMIDE 250MG",
      "CODE": 779,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "01\/14\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-DIGOXIN TAB 0.25MG",
      "CODE": 1438,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/18\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-DIMENATE",
      "CODE": 577,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TRAVEL ON TAB 50MG",
      "CODE": 2812,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/01\/2023",
      "EXPIRATION_DATE": "01\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FUMAR 200MG",
      "CODE": 294,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "01\/06\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FOLACID 5MG",
      "CODE": 578,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "01\/02\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-HYDROCHLOROTHIAZIDE",
      "CODE": 778,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/22\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "TEVA-HYDROCHLOROTHIAZIDE",
      "CODE": 812,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "08\/13\/2023",
      "EXPIRATION_DATE": "03\/27\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 10MG",
      "CODE": 1031,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/23\/2023",
      "EXPIRATION_DATE": "02\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 25MG",
      "CODE": 1032,
      "UNIT_PRICE": 19,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/20\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PRAMINE TAB 50MG",
      "CODE": 1030,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/05\/2023",
      "EXPIRATION_DATE": "02\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-MEPRO 200MG",
      "CODE": 506,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/17\/2023",
      "EXPIRATION_DATE": "02\/21\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-MEPRO 400MG",
      "CODE": 505,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/02\/2023",
      "EXPIRATION_DATE": "02\/01\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-NIDAZOL TAB 250MG",
      "CODE": 1033,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FURAN TAB 50MG",
      "CODE": 1298,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "02\/25\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FURAN 100MG",
      "CODE": 504,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-BUTAZONE TAB 100MG",
      "CODE": 2563,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "01\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-PREDNISOLONE 5MG",
      "CODE": 500,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/20\/2023",
      "EXPIRATION_DATE": "03\/26\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "TEVA-PREDNISONE",
      "CODE": 507,
      "UNIT_PRICE": 5,
      "COMPANY_NAME": "TEVA CANADA LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "02\/19\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-QUINIDIN 200MG",
      "CODE": 296,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/29\/2023",
      "EXPIRATION_DATE": "03\/29\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-RESERPINE TAB 0.25MG",
      "CODE": 814,
      "UNIT_PRICE": 12,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "01\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-SOXAZOLE 500MG",
      "CODE": 580,
      "UNIT_PRICE": 15,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/28\/2023",
      "EXPIRATION_DATE": "03\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-TETRA 250MG",
      "CODE": 291,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/24\/2023",
      "EXPIRATION_DATE": "03\/07\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-BUTAMIDE 500MG",
      "CODE": 683,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/13\/2023",
      "EXPIRATION_DATE": "02\/11\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-FLURAZINE TAB 1MG",
      "CODE": 1302,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/06\/2023",
      "EXPIRATION_DATE": "01\/08\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 2MG",
      "CODE": 1303,
      "UNIT_PRICE": 18,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/30\/2023",
      "EXPIRATION_DATE": "02\/13\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 5MG",
      "CODE": 1304,
      "UNIT_PRICE": 16,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/02\/2023",
      "EXPIRATION_DATE": "02\/03\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-TRIFLUZINE - TAB 10MG",
      "CODE": 1305,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/27\/2023",
      "EXPIRATION_DATE": "02\/18\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "NOVO-HEXIDYL 2MG",
      "CODE": 688,
      "UNIT_PRICE": 9,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "08\/11\/2023",
      "EXPIRATION_DATE": "02\/29\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-HEXIDYL 5MG",
      "CODE": 496,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "03\/16\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "NOVO-FERROSULFA TAB 300MG(FCT)",
      "CODE": 11222,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "NOVOPHARM LIMITED",
      "PRODUCTION_DATE": "09\/14\/2023",
      "EXPIRATION_DATE": "03\/28\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "CORTROSYN INJ 0.25MG",
      "CODE": 1954,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "AMPHASTAR PHARMACEUTICALS, INC.",
      "PRODUCTION_DATE": "08\/09\/2023",
      "EXPIRATION_DATE": "01\/10\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DECA DURABOLIN INJ 50MG\/ML",
      "CODE": 1640,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ORGANON CANADA LTD LTEE",
      "PRODUCTION_DATE": "09\/04\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ORTHO-NOVUM 1\/50 TABLETS (21 DAY)",
      "CODE": 1853,
      "UNIT_PRICE": 7,
      "COMPANY_NAME": "JANSSEN INC",
      "PRODUCTION_DATE": "08\/14\/2023",
      "EXPIRATION_DATE": "02\/02\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "DILANTIN",
      "CODE": 1036,
      "UNIT_PRICE": 8,
      "COMPANY_NAME": "BGP PHARMA ULC",
      "PRODUCTION_DATE": "08\/26\/2023",
      "EXPIRATION_DATE": "01\/16\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "DILANTIN",
      "CODE": 1037,
      "UNIT_PRICE": 10,
      "COMPANY_NAME": "BGP PHARMA ULC",
      "PRODUCTION_DATE": "09\/12\/2023",
      "EXPIRATION_DATE": "03\/23\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "ZARONTIN",
      "CODE": 771,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "SEARCHLIGHT PHARMA INC",
      "PRODUCTION_DATE": "08\/25\/2023",
      "EXPIRATION_DATE": "03\/24\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "CELONTIN CAP 300MG",
      "CODE": 763,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "ERFA CANADA 2012 INC",
      "PRODUCTION_DATE": "08\/04\/2023",
      "EXPIRATION_DATE": "02\/22\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUININE SULFATE CAP 200MG",
      "CODE": 1085,
      "UNIT_PRICE": 14,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "09\/08\/2023",
      "EXPIRATION_DATE": "01\/21\/2024",
      "PRESCRIPTION": 0
     },
     {
      "DRUG_NAME": "QUININE SULFATE CAP 300MG",
      "CODE": 770,
      "UNIT_PRICE": 20,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "08\/05\/2023",
      "EXPIRATION_DATE": "02\/23\/2024",
      "PRESCRIPTION": 1
     },
     {
      "DRUG_NAME": "THROMBOSTAT 1000UNITS",
      "CODE": 1047,
      "UNIT_PRICE": 11,
      "COMPANY_NAME": "PARKE-DAVIS DIVISION, WARNER-LAMBERT CANADA INC.",
      "PRODUCTION_DATE": "08\/06\/2023",
      "EXPIRATION_DATE": "03\/11\/2024",
      "PRESCRIPTION": 1
     }
  ]
}