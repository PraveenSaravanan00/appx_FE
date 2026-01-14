import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ProfileAddDialogComponent } from 'src/app/@core/dialog/profile-add-dialog/profile-add-dialog.component';
import { ProfileDescriptionComponent } from 'src/app/@core/dialog/profile-description/profile-description.component';
import { UserProfileService } from 'src/services/user-profile.service';
import { DomSanitizer } from '@angular/platform-browser';
import { AddSkillsComponent } from 'src/app/@core/dialog/add-skills/add-skills.component';
import { DeleteConfirmationDialogComponent } from 'src/app/@core/dialog/delete-confirmation/delete-confirmation-dialog/delete-confirmation-dialog.component';
import { ToastService } from 'src/services/toast.service';
import { MatTabGroup } from '@angular/material/tabs';
import { LoginService } from 'src/services/login.service';
import { ImageUploaderComponent } from '../../@core/dialog/image-uploader/image-uploader.component';
import { TimesheetDialogComponent } from 'src/app/@core/dialog/timesheet-dialog/timesheet-dialog.component';


@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent {
  constructor(public routeRef: Router, private routeRef1: ActivatedRoute, public dialog: MatDialog, private FormBuilderRef: FormBuilder, private httpRef: UserProfileService, private _sanitizer: DomSanitizer, private toasterRef: ToastService, public logRef: LoginService) { }

  ngOnInit() {
    this.allView();
    this.logRef.themeColor ? this.toggleValue = false : this.toggleValue = true
  }

  toggleValue!: boolean; // Define the property to bind to the slide toggle

  onToggleChange(newValue: boolean) {

    if (newValue) {
      this.logRef.themeColor = false
    } else {
      this.logRef.themeColor = true

    }
    // You can perform any actions here based on the new value
  }


  //   ngAfterContentChecked(){
  //     if(this.logRef.themeColor){
  //          document.documentElement.style.setProperty('--theme-color','white' );
  //    }else{
  //     //  document.documentElement.style.setProperty('--theme-color1','#282A35' );
  //     //  document.documentElement.style.setProperty('--theme-color2','#38444D' );



  //    }
  //  }
  oldPassword: string = ''
  newPassword: string = ''

  confirmPassword: string = ''

  // colorBar: string[] = ['white', '#1D2A35']
  resethide: boolean = true

  //   darkTheme(){
  // this.logRef.themeColor=true
  //   }

  //   lightTheme(){
  //     this.logRef.themeColor=false

  //   }

  colorApply() {
    //     console.log('kkk',this.toggleValue    
    // );

  }

  openSnackBar(status: string, message: string): void {
    if (status === 'success') {
      this.toasterRef.openSnackBarSuccess(message)

    } else if (status === 'error') {
      this.toasterRef.openSnackBarError(message)

    }
  }


  async setNewPassword() {
    if (this.newPassword === this.confirmPassword && this.oldPassword !== this.newPassword) {


      if (this.oldPassword == this.httpRef.password) {
        const temp = {
          'old_password': this.oldPassword,
          'new_password': this.newPassword
        }

        let newTemp


        this.httpRef.resetPassword(temp).subscribe(async (result) => {
          newTemp = await result






        })



        if (newTemp != 'undefined') {
          this.httpRef.password = this.newPassword
          this.openSnackBar('success', 'new password set successfully')
          this.backtoLoginProfile(0)

        } else {
          this.openSnackBar('error', 'Old password is not changed')

        }
      } else {
        this.openSnackBar('error', 'Old password is incorrect')
      }


    } else {
      this.openSnackBar('error', 'New password and Confirm Password are not same')

    }

  }

  backtoLoginProfile(index: number) {
    this.newPassword = ''
    this.confirmPassword = ''
    this.oldPassword = ''
    this.navigateToTab(index)

    // this.routeRef.navigate([''])

  }

  @ViewChild(MatTabGroup) tabGroup: MatTabGroup | undefined;

  // Function to navigate to a specific tab
  navigateToTab(index: number) {
    if (this.tabGroup) {
      this.tabGroup.selectedIndex = index;
    }

  }

  skills: any
  personalDetails: any = []
  personalDetailsEmpty: any = {
    fullName: '-',
    fatherName: '-',
    address: '-',
    zipCode: '-',
    dob: '-',
    email: '-',
    phone: '-',
    branch: '-',
    doj: '-'
  }
  projectData: any = []
  educationData: any = []
  employmentData: any = []
  fileName: any
  url: any
  file: File | null | any = null;
  profilePictureUrl: any = ''
  about: any = {}
  profilePictureForm = this.FormBuilderRef.group({
    profilePictureUrl: new FormControl(""),
  })



  allView() {
    this.skillsView()

    this.aboutView()

    this.newView()

    this.projectView()

    this.educationView()

    this.employmentView()

    this.imageView()
  }

  FileEdit(fieldName: string, data: any) {
    const dialogRef1 = this.dialog.open(ProfileAddDialogComponent, {
      disableClose: true,
      data: { user: fieldName, id: data }
    });
    dialogRef1.afterClosed().subscribe(result => {
      this.allView()
      dialogRef1.close()
      if (result) {

      }
    })


  }



  delete(fieldName: string, id: number) {
    const dialogRef1 = this.dialog.open(DeleteConfirmationDialogComponent, {
      disableClose: true,
    });

    dialogRef1.afterClosed().subscribe(result => {
      dialogRef1.close()
      if (result) {

        this.httpRef.projectDelete(fieldName, id).subscribe((result) => {
          if (result) {
            this.allView()

          } else {
            this.allView()

          }
        })
      }
    })

  }


  skillsView() {
    this.httpRef.userView('skills').subscribe((result) => {
      if (result != null) {
        this.temp = result
        this.skills = this.temp
      } else {
        this.skills = []
      }

    })
  }
  temp: any

  aboutView() {
    this.httpRef.userView('ProfileDetails').subscribe((result) => {
      if (result != null) {
        let newTemp: any = result
        this.temp = newTemp[0]
        this.about.description = this.temp.about
        this.about.id = this.temp.id
        this.about.profilePictureUrl = this.temp.profilePictureUrl
        this.about.UUID = this.temp.UUID
      } else {
        this.about = {}
      }


    })
  }

  employmentView() {
    this.httpRef.userView('EmploymentDetails').subscribe((result) => {
      if (result != null) {
        this.employmentData = result
      } else {
        this.employmentData = []
      }


    })
  }


  newView() {
    this.httpRef.userView('PersonalDetails').subscribe((result) => {
      if (result != null) {

        this.personalDetails = result
        this.personalDetails.forEach((element: any, index: number) => {
          localStorage.setItem("resource", (element.fullName))
        })
      } else {
        this.personalDetails = []
      }

      // localStorage.setItem("empId", (this.personalDetails))

    })
  }

  projectView() {
    this.httpRef.userView('ProjectDetails').subscribe((result) => {
      if (result != null) {
        this.projectData = result
      }
      else {
        this.projectData = []
      }


    })
  }

  educationView() {
    this.httpRef.userView('EducationalDetails').subscribe((result) => {
      if (result != null) {
        this.educationData = result
      } else {
        this.educationData = []
      }


    })
  }

  link: any
  @ViewChild('fileInput', { static: false }) fileInput: ElementRef | undefined;

  async handleFileChange(event: Event | any) {
    // this.file = event.target.files[0];

    let temp: any = event

    const dialogRef1 = this.dialog.open(ImageUploaderComponent, {
      disableClose: true,
      data: temp
    });
    dialogRef1.afterClosed().subscribe(result => {
      this.allView()
      dialogRef1.close()
      if (result.status) {
        this.link = result.link.changingThisBreaksApplicationSecurity
        this.httpRef.userView('ProfileDetails').subscribe((result) => {

          if (result) {
            let newTemp: any = result
            this.temp = newTemp[0];
            let tempvariable = {
              id: this.temp.id,
              profilePictureUrl: this.link,
              about: this.temp.about,
              uuid: this.temp.uuid
            };

            this.httpRef.profileDetailsPut(this.temp.id, tempvariable).subscribe((result) => {

              if (result != 'undefined') {
                if (this.fileInput) {
                  this.fileInput.nativeElement.value = null;

                }
                this.allView()
              }
            });

          }

        })

      } else {
        if (this.fileInput) {
          this.fileInput.nativeElement.value = null;

        }

      }



    })


  }










  // try {
  //   if (!this.file) {
  //     console.error('No file selected.');
  //     return;
  //   }

  //   const formData = new FormData();
  //   formData.append('file', this.file);
  //   // formData.append('_id', 'CFO555');

  //   this.httpRef.userView('ProfileDetails').subscribe((result) => {




  //     if (result) {
  //       let newTemp:any=result
  //       this.temp = newTemp[0];

  //       let tempvariable = {
  //         id: this.temp.id,
  //         profilePictureUrl: '', // You cannot set this here, you need to wait for the file to be read
  //         about: this.temp.about,
  //         uuid: this.temp.uuid
  //       };

  //       // Here you should read the file asynchronously using FileReader
  //       const reader = new FileReader();
  //       reader.onload = () => {
  //         // Set the profilePictureUrl after the file is read
  //         tempvariable.profilePictureUrl = reader.result as string;
  //         // Now, you can proceed with the HTTP request
  //         this.httpRef.profileDetailsPut(this.temp.id, tempvariable).subscribe((result) => {

  //           if(result!='undefined'){
  //             this.allView()
  //           }
  //         });
  //       };
  //       reader.onerror = (error) => {
  //         console.error('Error reading file:', error);
  //       };
  //       reader.readAsDataURL(this.file);

  //     } else {
  //       this.about = {};
  //     }
  //   });
  // } catch (error) {
  //   console.error('Error uploading file:', error);
  // }
  // }



  // async handleFileChange(event: any) {
  //   this.file = event.target.files[0];

  //   try {
  //     if (!this.file) {
  //       console.error('No file selected.');
  //       return;
  //     }
  //     const formData = new FileReader();
  //     // formData.append('file', this.file);
  //     // formData.append('_id', 'CFO555');



  //     this.httpRef.userView('ProfileDetails').subscribe((result) => {
  //       if (result != null) {
  //         this.temp = result

  //         let tempvariable={
  //           id:this.temp.id,
  //           profilePictureUrl:formData.result,
  //           about: this.temp.about,
  //           uuid:this.temp.uuid
  //         }

  //         this.httpRef.profileDetailsPut(this.temp.id,tempvariable).subscribe((result)=>{
  //           console.log('put profile',result);

  //         })




  //         // console.log('about', this.about.description);
  //       } else {
  //         this.about = {}
  //       }


  //     })



  //   } catch (error) {
  //     console.error('Error uploading file:', error);
  //   }
  // }









  // readUrl(e: any) {
  //   this.fileName = e.target.files[0].name;
  //   this.readThis(e.target);
  // }

  // readThis(inputValue: any): void {
  //   var file: File = inputValue.files[0];
  //   var myReader: FileReader = new FileReader();
  //   myReader.onloadend = (e) => {
  //     this.url = myReader.result;
  //     this.profilePictureUrl = this.url
  //     let newUrl = { profilePictureUrl: this.url }
  //     this.httpRef.addNewData('upload', newUrl).subscribe(result => console.log('result',result)
  //     )
  //   }
  //   myReader.readAsDataURL(file);
  // }


  view() {
    // this.httpRef.userView('getEmployee').subscribe(result => {
    //   let resultVariable: any = result;
    //   this.about.description = resultVariable.data.findEmployeeById.aboutData
    //   if (resultVariable.data.findEmployeeById.personalData) {
    //     this.personalDetails = resultVariable.data.findEmployeeById.personalData
    //   } else {
    //     this.personalDetails = this.personalDetailsEmpty
    //   }
    //   this.projectData = resultVariable.data.findEmployeeById.projectData
    //   this.educationData = resultVariable.data.findEmployeeById.educationalData
    //   this.employmentData = resultVariable.data.findEmployeeById.employmentData
    //   this.skills = resultVariable.data.findEmployeeById.skills
    // })
  }

  imageView() {
    this.httpRef.profileDetailsGet(this.httpRef.id).subscribe(result => {
      let resultVariable: any = result;
      let temp = resultVariable[0].profilePictureUrl
      this.profilePictureUrl = temp
    })
  }

  addProfileData(user: string, id: number): void {
    const dialogRef1 = this.dialog.open(ProfileAddDialogComponent, {
      disableClose: true,
      data: { user: user, id: id }
    });
    dialogRef1.afterClosed().subscribe(result => {
      this.allView()
      dialogRef1.close()
      if (result) {

      }
    })
  }



  addData(user: string): void {
    const dialogRef1 = this.dialog.open(ProfileAddDialogComponent, {
      disableClose: true,
      data: { user: user, id: 0 }
    });
    dialogRef1.afterClosed().subscribe(result => {
      this.allView()
      dialogRef1.close()
      if (result) {

      }
    })
  }

  addedSkill() {
    const dialogRef1 = this.dialog.open(AddSkillsComponent, {
      disableClose: true,
    });
    dialogRef1.afterClosed().subscribe(result => {
      this.skillsView()
      dialogRef1.close()
      if (result) {
      }
    })
  }

  openTimesheet(data:any){
    const dialogRef1 = this.dialog.open(TimesheetDialogComponent  , {
      disableClose: true,
      data: data
    });

    dialogRef1.afterClosed().subscribe(result => {
      dialogRef1.close()
      if (result) {
      }
    })
  }

  info(description: any): void {
    const dialogRef1 = this.dialog.open(ProfileDescriptionComponent, {
      disableClose: true,
      data: description
    });

    dialogRef1.afterClosed().subscribe(result => {
      dialogRef1.close()
      if (result) {
      }
    })
  }
}