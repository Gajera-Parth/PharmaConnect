import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-donateblood-dialog',
  templateUrl: './donateblood-dialog.component.html',
  styleUrls: ['./donateblood-dialog.component.sass']
})
export class DonatebloodDialogComponent {

  bloodgroups  = ['O-','O+','A-','A+','B-','B+','AB-','AB+'];

  DonateBloodForm = new FormGroup({
    firstName: new FormControl('',Validators.required),
    lastName: new FormControl('',Validators.required),
    address: new FormControl('',Validators.required),
    age: new FormControl('',[Validators.min(0)]),
    email: new FormControl('',[Validators.required,Validators.email]),
    phone: new FormControl('',Validators.required),
    bloodgroup: new FormControl('',Validators.required),
    hasDonated: new FormControl('',Validators.required)
  });
}
