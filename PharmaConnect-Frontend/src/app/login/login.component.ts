import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.sass']
})
export class LoginComponent {
  public loginForm: FormGroup;
  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      email: ['', Validators.required, Validators.email],
      password: ['', Validators.required, Validators.minLength(6), Validators.maxLength(15)]
    });
  }

  login(){
  //   this.http.get<any>("")
  //   .subscribe(res=>{
  //     const user = res.find((a:any)=>{
  //       return a.username === this.loginForm.value.username && a.password === this.loginForm.value.password
  //     });
  //     if(user){
  //       alert("Logged In")
  //       this.loginForm.reset();
  //       this.router.navigate(['dashboard'])
  //     }
  //     else{
  //       alert("User not found")
  //     }
  //   },err=>{
  //     alert("Something went wrong")
    }
}
