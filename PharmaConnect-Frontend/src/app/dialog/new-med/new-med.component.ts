import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-new-med',
  templateUrl: './new-med.component.html',
  styleUrls: ['./new-med.component.sass']
})
export class NewMedComponent {
  public NewMedForm: FormGroup;

  constructor(private formBuilder: FormBuilder, private dialogRef: MatDialogRef<NewMedComponent>) {
    this.NewMedForm = this.formBuilder.group({
      name: [''],
      count: ['']
    });
  }

  save() {
    this.dialogRef.close(this.NewMedForm.value);
  }

  close() {
      this.dialogRef.close();
  }
}
