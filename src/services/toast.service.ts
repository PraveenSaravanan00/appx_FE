import { Injectable, TemplateRef, } from '@angular/core';
import { Toaster } from ".angular/../../src/app/@core/models/toaster"
import { MatSnackBar } from '@angular/material/snack-bar';
@Injectable({
  providedIn: 'root'
})
export class ToastService {
  constructor(private _snackBar: MatSnackBar) { }
  openSnackBarSuccess(message: string) {
    this._snackBar.open(message, 'X', {
      horizontalPosition: "end",
      verticalPosition: "top",
      duration: 3000,
      panelClass: ['success']
    });
  }
  openSnackBarError(message: string) {
    this._snackBar.open(message, 'X', {
      horizontalPosition: "end",
      verticalPosition: "top",
      duration: 3000,
      panelClass: ['error']
    });
  }
}
