import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-profile-description',
  templateUrl: './profile-description.component.html',
  styleUrls: ['./profile-description.component.scss']
})
export class ProfileDescriptionComponent {
  description: any = ''
  constructor(@Inject(MAT_DIALOG_DATA) public data: boolean, private dialogRef1: MatDialogRef<ProfileDescriptionComponent>) {
    this.description = data
  }

  yes(): void {
    this.dialogRef1.close()
  }

  no(): void {
    this.dialogRef1.close()
  }
}
