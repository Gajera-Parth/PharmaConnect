import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-update-med',
  templateUrl: './update-med.component.html',
  styleUrls: ['./update-med.component.sass']
})
export class UpdateMedComponent {

  public UpdateMedForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private dialogRef: MatDialogRef<UpdateMedComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.UpdateMedForm = this.formBuilder.group({
      id:this.formBuilder.control(this.data.id),
      name:this.formBuilder.control(this.data.name),
      count:this.formBuilder.control(this.data.count)
    });
  }

  save() {
    this.dialogRef.close(this.UpdateMedForm.value);
  }

  close() {
    this.dialogRef.close(this.data);
  }

}
