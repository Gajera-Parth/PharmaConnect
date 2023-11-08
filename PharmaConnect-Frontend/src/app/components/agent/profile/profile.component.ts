import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StoreService } from 'src/app/services/store.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.sass']
})
export class ProfileComponent implements OnInit {
  public storeProfileForm !: FormGroup;
  public submitted: boolean = false;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private storeService: StoreService
  ) {}
  ngOnInit(): void {
    const storeId = localStorage.getItem("storeId");
    const token = localStorage.getItem("token");
    this.storeProfileForm = new FormGroup({
      storeName: new FormControl('', [Validators.required]),
      managerName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(6), Validators.maxLength(15)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$")]),
      address: new FormControl('', [Validators.required]),
      zip: new FormControl('', [Validators.required]),
      registrationNumber: new FormControl('', [Validators.required])
    });
    this.storeService.getProfile(storeId, {"role": "ROLE_ADMIN"}, token).subscribe((data) => {
      console.log(data);
      this.storeProfileForm = new FormGroup({
        storeName: new FormControl(data.store_name, [Validators.required]),
        managerName: new FormControl(data.manager_name, [Validators.required]),
        email: new FormControl(data.email, [Validators.required, Validators.email]),
        password: new FormControl(data.password, [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(6), Validators.maxLength(15)]),
        mobile: new FormControl(data.phone, [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$")]),
        address: new FormControl(data.address, [Validators.required]),
        zip: new FormControl(data.zipcode, [Validators.required]),
        registrationNumber: new FormControl(data.registration_number, [Validators.required])
      });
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
