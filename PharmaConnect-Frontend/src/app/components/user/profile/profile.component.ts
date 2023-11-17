import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.sass']
})
export class UserProfileComponent implements OnInit {
  public customerProfileForm !: FormGroup;
  public submitted: boolean = false;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}
  ngOnInit(): void {
    const emailId = localStorage.getItem("emailId");
    const token = localStorage.getItem("token");
    this.customerProfileForm = new FormGroup({
      fullname: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W).+$"), Validators.minLength(8), Validators.maxLength(16)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$"), Validators.minLength(8), Validators.maxLength(16)]),
      dob: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
      zip: new FormControl('', [Validators.required])
    });
    this.userService.getUserProfile({"emailID": emailId}, token).subscribe((response) => {
      const userData = response.Success;
      this.customerProfileForm = new FormGroup({
        fullname: new FormControl(userData.name, [Validators.required]),
        email: new FormControl(userData.email, [Validators.required, Validators.email]),
        password: new FormControl(userData.password, [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(6), Validators.maxLength(15)]),
        mobile: new FormControl(userData.phone, [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$")]),
        dob: new FormControl(userData.date_Of_Birth, [Validators.required]),
        address: new FormControl(userData.address, [Validators.required]),
        zip: new FormControl(userData.zipcode, [Validators.required]),
      });
    });
  }
  
  logout() {
    localStorage.removeItem('storeId');
    localStorage.removeItem('emailId');
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    this.router.navigate(['login']);
  }

  save() {
    this.submitted = true;
    const userInfo =  {
      name: this.customerProfileForm.get('fullname')?.value,
      email: this.customerProfileForm.get('email')?.value,
      password: this.customerProfileForm.get('password')?.value,
      address: this.customerProfileForm.get('address')?.value,
      zipcode: this.customerProfileForm.get('zip')?.value,
      updatedAt: new Date(Date.now()).toISOString().split('.')[0],
      createdAt: new Date(Date.now()).toISOString().split('.')[0],
      date_Of_Birth: this.customerProfileForm.get('dob')?.value,
      phone: this.customerProfileForm.get('mobile')?.value,
    };
    this.userService.updateUserProfile(userInfo).subscribe(response => {
      alert("Profile updated successfully.");
    }, error => {
      alert("An error occured");
    });
  }
}
