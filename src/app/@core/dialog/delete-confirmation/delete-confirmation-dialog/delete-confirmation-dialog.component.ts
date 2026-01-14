import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-delete-confirmation-dialog',
  templateUrl: './delete-confirmation-dialog.component.html',
  styleUrls: ['./delete-confirmation-dialog.component.scss']
})
export class DeleteConfirmationDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: boolean, private dialogRef1: MatDialogRef<DeleteConfirmationDialogComponent>, private routeRef: Router) { }

  yes(): void {
    this.dialogRef1.close(this.data = true)
  }

  no(): void {
    this.dialogRef1.close()
  }
}
