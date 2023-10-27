import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.sass']
})
export class ProfileComponent {
  constructor(private route: ActivatedRoute, private router: Router) {}
  public storeProfileForm !: FormGroup;
  public submitted: boolean = false;
  
  logout() {
    this.router.navigate(['login']);
  }

  save() {
    
  }
}
