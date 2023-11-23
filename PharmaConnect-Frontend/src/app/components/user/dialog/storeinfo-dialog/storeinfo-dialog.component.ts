import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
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
  reviewList: any[] = [];
  user: any;
  date: any;
  constructor(  private dialogRef: MatDialogRef<StoreinfoDialogComponent>,
                @Inject(MAT_DIALOG_DATA) public store: any,
                private storeService: StoreService,
                private _snackBar: MatSnackBar
              )
  {}

  ngOnInit(): void {
    this.storeService.getStoreReviews(this.store.store_id).subscribe(data => {
      this.reviewList = data;
      this.reviewGiven = this.userReviewExists(this.reviewList);   
    }, error => {
      this._snackBar.open("Error", "Close",{ duration: 3000 });
    })
  }

  userReviewExists(list: any){
    let user = localStorage.getItem("userId");
    let temp = list.filter((x: { userId: string | null; }) => x.userId===user);
    if(temp===null){
      return false
    }
    return true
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

    this.reviewGiven = true;
    
  }

  close() {
    this.dialogRef.close({isSave: false, data: this.store});
  }

}
