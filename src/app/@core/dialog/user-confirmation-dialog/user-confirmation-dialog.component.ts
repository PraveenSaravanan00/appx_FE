import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LoginService } from 'src/services/login.service';

@Component({
  selector: 'app-user-confirmation-dialog',
  templateUrl: './user-confirmation-dialog.component.html',
  styleUrls: ['./user-confirmation-dialog.component.scss']
})
export class UserConfirmationDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: boolean, private dialogRef1: MatDialogRef<UserConfirmationDialogComponent>, private routeRef: Router, public loginRef: LoginService ) { }

  yes(): void {
    this.loginRef.themeColor = false

   
    this.dialogRef1.close(this.data = true)
  }

  no(): void {
    this.dialogRef1.close()
  }
}
