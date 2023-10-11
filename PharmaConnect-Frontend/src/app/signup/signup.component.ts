import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.sass']
})
export class SignupComponent implements OnInit {

  public signupForm !: FormGroup;
  public submitted: boolean = false;
  public role: string = 'customer';

  constructor(private authService: AuthenticationService){ }

  ngOnInit() {
    this.signupForm = new FormGroup({
      fullname: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(15)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$"), Validators.minLength(8), Validators.maxLength(16)]),
      dob: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
      zip: new FormControl('', [Validators.required])
    });
  }

  signUp(){
    this.submitted = true;
    const userInfo = {
      fullname: this.signupForm.get('fullname'),
      email: this.signupForm.get('email'),
      password: this.signupForm.get('password'),
      mobile: this.signupForm.get('mobile'),
      dob: this.signupForm.get('dob'),
      address: this.signupForm.get('address'),
      zip: this.signupForm.get('zip'),
      role: this.role
    };
    this.authService.signup(userInfo)
      .subscribe((data: any) => {
        alert("Successfully signed up");
        this.signupForm.reset();
      }, (error) => {
        alert("An error has occured");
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
    this.role = event.value;
  }
}
