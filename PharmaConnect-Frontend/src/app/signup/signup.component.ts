import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.sass']
})
export class SignupComponent implements OnInit {

  public customerSignupForm !: FormGroup;
  public storeSignupForm !: FormGroup;
  public submitted: boolean = false;
  public role: string = 'customer';

  constructor(private authService: AuthenticationService){ }

  ngOnInit() {
    this.customerSignupForm = new FormGroup({
      fullname: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(6), Validators.maxLength(15)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$"), Validators.minLength(8), Validators.maxLength(16)]),
      dob: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
      zip: new FormControl('', [Validators.required])
    });

    this.storeSignupForm = new FormGroup({
      storeName: new FormControl('', [Validators.required]),
      managerName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(6), Validators.maxLength(15)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern("^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$")]),
      address: new FormControl('', [Validators.required]),
      zip: new FormControl('', [Validators.required]),
      registrationNumber: new FormControl('', [Validators.required])
    });
  }

  signUp(){
    this.submitted = true;
    // const userInfo = this.role === "customer" ? {
    //   fullname: this.customerSignupForm.get('fullname'),
    //   email: this.customerSignupForm.get('email'),
    //   password: this.customerSignupForm.get('password'),
    //   mobile: this.customerSignupForm.get('mobile'),
    //   dob: this.customerSignupForm.get('dob'),
    //   address: this.customerSignupForm.get('address'),
    //   zip: this.customerSignupForm.get('zip'),
    //   role: this.role
    // } : {
    //   storeName: this.storeSignupForm.get('storeName'),
    //   managerName: this.storeSignupForm.get('managerName'),
    //   email: this.storeSignupForm.get('email'),
    //   password: this.storeSignupForm.get('password'),
    //   mobile: this.storeSignupForm.get('mobile'),
    //   address: this.storeSignupForm.get('address'),
    //   zip: this.storeSignupForm.get('zip'),
    //   registrationNumber: this.storeSignupForm.get('registrationNumber'),
    //   role: this.role
    // };
    const userInfo = {
      name: this.customerSignupForm.get('fullname')?.value,
      email: this.customerSignupForm.get('email')?.value,
      password: this.customerSignupForm.get('password')?.value,
      address: this.customerSignupForm.get('address')?.value,
      zipcode: this.customerSignupForm.get('zip')?.value,
      updatedAt: new Date(Date.now()).toISOString(),
      createdAt: new Date(Date.now()).toISOString(),
      date_Of_Birth: this.customerSignupForm.get('dob')?.value,
      phone: this.customerSignupForm.get('mobile')?.value
    };
    console.log(userInfo);
    this.authService.signup(userInfo)
      .subscribe((data: any) => {
        alert("Successfully signed up");
        this.customerSignupForm.reset();
        this.submitted = false;
      }, (error) => {
        alert(`An error has occured ${error}`);
      });
    // this.http.post<any>("",this.signupForm.value)
    // .subscribe(res=>{
    //   alert("Successfully Signed Up")
    //   this.signupForm.reset()
    //   this.router.navigate(['login'])
    // },err=>{
    //   alert("Something went wrong")
    // })
  }

  changeRole(event: any) {
    console.log(event);
    this.role = event.value;
  }
}
