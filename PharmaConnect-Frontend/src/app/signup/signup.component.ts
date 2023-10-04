import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.sass']
})
export class SignupComponent {

  public signupForm !: FormGroup;
  constructor(private formBuilder: FormBuilder){
    this.signupForm = this.formBuilder.group({
      fullname:['', Validators.required],
      email:['', Validators.required, Validators.email],
      password:['', Validators.required, Validators.minLength(6), Validators.maxLength(15)],
      mobile:['', Validators.required, Validators.pattern("^[0-9]*$"), Validators.minLength(10), Validators.maxLength(10)],
      address:['', Validators.required],
      zip:['', Validators.required]
    })
  }

  signUp(){
    // this.http.post<any>("",this.signupForm.value)
    // .subscribe(res=>{
    //   alert("Successfully Signed Up")
    //   this.signupForm.reset()
    //   this.router.navigate(['login'])
    // },err=>{
    //   alert("Something went wrong")
    // })
  }
}
