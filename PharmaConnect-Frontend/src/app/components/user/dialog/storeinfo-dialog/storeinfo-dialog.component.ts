import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { StoreService } from 'src/app/services/store.service';

@Component({
  selector: 'app-storeinfo-dialog',
  templateUrl: './storeinfo-dialog.component.html',
  styleUrls: ['./storeinfo-dialog.component.sass']
})
export class StoreinfoDialogComponent {

  rating: any;
  comment: string='';
  reviewGiven: boolean = false;
  user: any;
  date: any;
  constructor(  private dialogRef: MatDialogRef<StoreinfoDialogComponent>,
                @Inject(MAT_DIALOG_DATA) public store: any,
                private storeService: StoreService)
  {}

  ngOnInit(): void {
    this.storeService.getStoreReviews(this.store.store_id).subscribe(data => {

      if(data.rating!==null && data.message!==null){
        this.reviewGiven = true;
        this.rating = data.rating;
        this.comment = data.message; 
        this.user = data.userName;
        this.date = data.Date;
      }

    }, error => {
      alert("An error occurred");
    })
  }

  rate(index: number){
    this.rating = index;
  }

  submit(){
    if(this.rating!==null && this.comment!=''){
      let reviewPost = {"rating":this.rating, "message":this.comment};
      this.storeService.addStoreReviews(reviewPost).subscribe( (res)=>{
          console.log("Review submitted");
      });
    }
    
  }

  close() {
    this.dialogRef.close({isSave: false, data: this.store});
  }

}
