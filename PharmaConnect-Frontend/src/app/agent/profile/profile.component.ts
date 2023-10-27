import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.sass']
})
export class ProfileComponent implements OnInit {
  public storeProfileForm !: FormGroup;
  public submitted: boolean = false;
  constructor(private route: ActivatedRoute, private router: Router) {}
  ngOnInit(): void {
    this.storeProfileForm = new FormGroup({
      storeName: new FormControl('Med Store', [Validators.required]),
      managerName: new FormControl('Rameez', [Validators.required]),
      email: new FormControl('medstore@gmail.com', [Validators.required, Validators.email]),
      password: new FormControl('#Pass@123', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(6), Validators.maxLength(15)]),
      mobile: new FormControl('9999999999', [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$")]),
      address: new FormControl('Kundan Heritage, Flat No. 7, Opp. Khadki Railway Station, Pune', [Validators.required]),
      zip: new FormControl('411003', [Validators.required]),
      registrationNumber: new FormControl('med123', [Validators.required])
    });
  }
  
  logout() {
    this.router.navigate(['login']);
  }

  save() {
    this.submitted = true;
    const userInfo =  {
      name: this.storeProfileForm.get('fullname')?.value,
      email: this.storeProfileForm.get('email')?.value,
      password: this.storeProfileForm.get('password')?.value,
      address: this.storeProfileForm.get('address')?.value,
      zipcode: this.storeProfileForm.get('zip')?.value,
      updatedAt: new Date(Date.now()).toISOString(),
      createdAt: new Date(Date.now()).toISOString(),
      date_Of_Birth: this.storeProfileForm.get('dob')?.value,
      phone: this.storeProfileForm.get('mobile')?.value,
    };
  }
}
