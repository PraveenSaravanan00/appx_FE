// import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
// import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
// import { TimeSheetServiceService } from 'src/services/time-sheet-service.service';
// import { ToastService } from 'src/services/toast.service';

// @Component({
//   selector: 'app-timesheet-dialog',
//   templateUrl: './timesheet-dialog.component.html',
//   styleUrls: ['./timesheet-dialog.component.scss']
// })
// export class TimesheetDialogComponent {
//   projectId!: number

//   projectName!: string

//   @ViewChild('fileInput', { static: false }) fileInput!: ElementRef<HTMLInputElement>;


//   constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef1: MatDialogRef<TimesheetDialogComponent>, private timeRef: TimeSheetServiceService, private toasterRef: ToastService) {
//     let temp: any = data
//     this.projectId = temp.id
//     this.projectName = temp.projectName
//   }
//   openSnackBar(status: string, message: string): void {
//     if (status === 'success') {
//       this.toasterRef.openSnackBarSuccess(message)

//     } else if (status === 'error') {
//       this.toasterRef.openSnackBarError(message)
//     }
//   }


//   yes(): void {
//     this.dialogRef1.close()
//   }

//   no(): void {
//     this.dialogRef1.close()
//   }

//   files: any = [];

//   ngOnInit(): void {
//     this.viewFunction()
//   }

//   viewFunction() {
//     this.timeRef.getFiles(this.projectId).subscribe((data: any) => {
//       this.files = data;
//     });
//   }

//   selectedFile: File | null = null;
//   selectedYear: number | null = null;
//   selectedMonth: string | null = null;
//   months = [
//     { name: 'January', value: '01' },
//     { name: 'February', value: '02' },
//     { name: 'March', value: '03' },
//     { name: 'April', value: '04' },
//     { name: 'May', value: '05' },
//     { name: 'June', value: '06' },
//     { name: 'July', value: '07' },
//     { name: 'August', value: '08' },
//     { name: 'September', value: '09' },
//     { name: 'October', value: '10' },
//     { name: 'November', value: '11' },
//     { name: 'December', value: '12' },
//   ];

//   fileName: string = ''
//   onFileSelected(event: any) {
//     this.selectedFile = event.target.files[0];
//     let temp = this.selectedFile
//     if (temp) {
//       this.fileName = temp.name.slice(0, -5)
//     }
//   }

//   onUploadFile() {
//     if (this.selectedFile && this.selectedYear && this.selectedMonth) {
//       const reader = new FileReader();

//       reader.onload = () => {
//         const fileContent = reader.result as string;
//         const fileName = `timesheet_${this.projectName}_${this.selectedYear}_${this.selectedMonth}.xlsx`;
//         this.timeRef.uploadFile(fileContent, this.projectId, fileName).subscribe(response => {
//           // if(response){
//           this.selectedMonth = null
//           this.selectedYear = null
//           this.fileInput.nativeElement.value = '';

//           this.viewFunction()
//           this.openSnackBar('success', 'File uploaded successfully')

//         });
//       };

//       reader.readAsText(this.selectedFile);
//     } else {
//       this.openSnackBar('error', 'Select a file, month, and year')
//     }
//   }

//   onDownloadFile(tid: number) {
//     this.timeRef.downloadFile(tid).subscribe(blob => {
//       const link = document.createElement('a');
//       link.href = window.URL.createObjectURL(blob);
//       link.download = 'timesheet.xlsx';
//       link.click();
//     });
//   }
// }


import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TimeSheetServiceService } from 'src/services/time-sheet-service.service';
import { ToastService } from 'src/services/toast.service';

@Component({
  selector: 'app-timesheet-dialog',
  templateUrl: './timesheet-dialog.component.html',
  styleUrls: ['./timesheet-dialog.component.scss']
})
export class TimesheetDialogComponent {
  projectId!: number;
  projectName!: string;

  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef<HTMLInputElement>;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef1: MatDialogRef<TimesheetDialogComponent>,
    private timeRef: TimeSheetServiceService,
    private toasterRef: ToastService
  ) {
    let temp: any = data;
    this.projectId = temp.id;
    this.projectName = temp.projectName;
  }



  ngOnInit(): void {
        this.viewFunction()
      }

  files: any = [];
  selectedFile: File | null = null;
  selectedYear: number | null = null;
  selectedMonth: string | null = null;
  months = [
    { name: 'January', value: '01' },
    { name: 'February', value: '02' },
    { name: 'March', value: '03' },
    { name: 'April', value: '04' },
    { name: 'May', value: '05' },
    { name: 'June', value: '06' },
    { name: 'July', value: '07' },
    { name: 'August', value: '08' },
    { name: 'September', value: '09' },
    { name: 'October', value: '10' },
    { name: 'November', value: '11' },
    { name: 'December', value: '12' },
  ];

  fileName: string = '';

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      this.fileName = this.selectedFile.name.slice(0, -5);
    }
  }

  onUploadFile() {
    if (this.selectedFile && this.selectedYear && this.selectedMonth) {
      const reader = new FileReader();
      reader.onload = () => {
        const fileContent = reader.result as string;
        const base64Content = btoa(fileContent); // Convert to base64
        const fileName = `timesheet_${this.projectName}_${this.selectedYear}_${this.selectedMonth}.xlsx`;
        this.timeRef.uploadFile(base64Content, this.projectId, fileName).subscribe(response => {
          this.selectedMonth = null;
          this.selectedYear = null;
          this.selectedFile=null;
          this.fileInput.nativeElement.value = '';
          this.viewFunction();
          this.openSnackBar('success', 'File uploaded successfully');
        });
      };
      reader.readAsBinaryString(this.selectedFile);
    } else {
      this.openSnackBar('error', 'Select a file, month, and year');
    }
  }

  onDownloadFile(tid: number) {
    this.timeRef.downloadFile(tid).subscribe(response => {
      const base64Content = response.fileContent;
      const binaryContent = atob(base64Content); // Decode base64 to binary
      const arrayBuffer = new Uint8Array(binaryContent.length).map((_, i) => binaryContent.charCodeAt(i));
      const blob = new Blob([arrayBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = response.fileName;
      link.click();
    });
  }

  viewFunction() {
    this.timeRef.getFiles(this.projectId).subscribe((data: any) => {
      this.files = data;
    });
  }

  yes(): void {
    this.dialogRef1.close();
  }

  no(): void {
    this.dialogRef1.close();
  }

  openSnackBar(status: string, message: string): void {
    if (status === 'success') {
      this.toasterRef.openSnackBarSuccess(message);
    } else if (status === 'error') {
      this.toasterRef.openSnackBarError(message);
    }
  }
}
