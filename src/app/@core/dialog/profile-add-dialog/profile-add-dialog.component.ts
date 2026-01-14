import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserProfileService } from 'src/services/user-profile.service';

@Component({
  selector: 'app-profile-add-dialog',
  templateUrl: './profile-add-dialog.component.html',
  styleUrls: ['./profile-add-dialog.component.scss']
})
export class ProfileAddDialogComponent {

  aboutStatus: boolean = false
  profileStatus: boolean = false
  projectStatus: boolean = false
  educationalStatus: boolean = false
  employmentStatus: boolean = false
  educationalEditStatus:boolean=false
  projectEditStatus:boolean = false
  employmentEditStatus:boolean=false
  startYear: any = '-'
  endYear: any = '-'
  checked: any
  constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef1: MatDialogRef<ProfileAddDialogComponent>, private FormBuilderRef: FormBuilder, private httpRef: UserProfileService) {
    if (this.data.user == 'about') {
      this.aboutStatus = true
      this.profileStatus = false
      this.projectStatus = false
      this.educationalStatus = false
      this.employmentStatus = false
      this.projectEditStatus=false
      this.employmentEditStatus=false
      this.educationalEditStatus=false


      this.aboutForm.setValue({
        about: this.data.id.description
      })
    }
    else if (this.data.user == 'personal') {
      this.aboutStatus = false
      this.profileStatus = true
      this.projectStatus = false
      this.educationalStatus = false
      this.employmentStatus = false
      this.projectEditStatus=false
      this.employmentEditStatus=false
      this.educationalEditStatus=false

      this.httpRef.getPersonalData(this.data.id).subscribe((result)=>{
        var temp:any=result
        console.log('personalResult',temp[0]);

//         let d= temp[0].doj


// let year=d.slice(3)

// let month=d.slice(0,2)



// // let format=`"${year}-${month}-10T18:30:00.000Z"`


// let d =temp[0].doj;

// let year = d.slice(3);
// let month = d.slice(0, 2);

// let m=''

// console.log('dd',year);
// console.log('m',month);

// if(Number(month.slice(0,1))===0){
//   m=month.slice(1)

//   console.log('m',m);
  
// }else{

  
//   m=month
//   console.log('mn',m);
// }




// this.httpRef.yearPickerMonth=m
// this.httpRef.yearPickerYear=year




// // Creating a new Date object with the specified year, month, and day
// let formattedDate = new Date(`${year}-${month}-10T18:30:00.000Z`);

// // Converting the Date object to the desired format
// let finalResult = formattedDate.toISOString();

// console.log(finalResult);


// // console.log("dob",temp[0].dob,  'type dob',typeof temp[0].dob);
// // console.log("format",format,  'type',typeof format);



        this.personalDetailsForm.setValue({
          fullName: temp[0].fullName,
          branch: temp[0].branch,
          doj: temp[0].doj,
          dob: temp[0].dob,
          fatherName: temp[0].fatherName,
          address: temp[0].address,
          zipCode: temp[0].zipCode,
          email: temp[0].email,
          phone: temp[0].phone
        });

        // this.startYear= temp[0].doj


        // this.personalDetailsForm.value.address=temp[0].address
        // this.personalDetailsForm.value.branch=temp[0].branch

        
      })
    }
    else if (this.data.user == 'project') {
      this.aboutStatus = false
      this.profileStatus = false
      this.projectStatus = true
      this.educationalStatus = false
      this.employmentStatus = false
      this.projectEditStatus=false
      this.employmentEditStatus=false
      this.educationalEditStatus=false

    } 
    
    else if(this.data.user =='projectEdit'){
      this.aboutStatus = false
      this.profileStatus = false
      this.projectStatus = false
      this.educationalStatus = false
      this.employmentStatus = false
      this.employmentEditStatus=false
      this.projectEditStatus=true
      this.educationalEditStatus=false


      console.log('this.data.projectName',this.data.id.projectName);
      

      this.projectForm.setValue({
        projectName: this.data.id.projectName,
        projectDescription: this.data.id.projectDescription,
        stack: this.data.id.stack,
        role: this.data.id.role,
        reportedTo: this.data.id.reportedto,
        checked:''
      })
    }

    
    else if (this.data.user == 'education') {
      this.aboutStatus = false
      this.profileStatus = false
      this.projectStatus = false
      this.educationalStatus = true
      this.employmentStatus = false
      this.employmentEditStatus=false
      this.projectEditStatus=false
      this.educationalEditStatus=false

    } 

    else if(this.data.user =='educationEdit'){
      this.aboutStatus = false
      this.profileStatus = false
      this.projectStatus = false
      this.educationalStatus = false
      this.employmentStatus = false
      this.employmentEditStatus=false
      this.projectEditStatus=false
      this.educationalEditStatus=true


      console.log('this.data.projectName',this.data.id);
      

      this.educationalForm.setValue({
        degree: this.data.id.degree,
        major: this.data.id.major,
        institute: this.data.id.institute
      })
    }
    
    else if(this.data.user =='employmentEdit'){
      this.aboutStatus = false
      this.profileStatus = false
      this.projectStatus = false
      this.educationalStatus = false
      this.employmentStatus = false
      this.employmentEditStatus=true
      this.projectEditStatus=false

      console.log('this.data.projectName',this.data.id.role);
      

      this.employmentForm.setValue({
        role: this.data.id.role,
        category: this.data.id.category,
        description: this.data.id.description
      })
    }
    else if (this.data.user == 'employment') {
      this.aboutStatus = false
      this.profileStatus = false
      this.projectStatus = false
      this.educationalStatus = false
      this.employmentStatus = true
    }
  }

  aboutForm = this.FormBuilderRef.group({
    about: new FormControl("", [Validators.required, Validators.maxLength(256), Validators.pattern(/^[^`~!@#$%\^*()+={}|[\]\\:;"<>?]*$/)]),
  })

  personalDetailsForm = this.FormBuilderRef.group({
    fullName: new FormControl("", [Validators.required, Validators.maxLength(30), Validators.pattern('^[a-zA-Z ]*$')]),
    branch: new FormControl("", [Validators.required]),
    doj: new FormControl(""),
    dob: new FormControl("", [Validators.required]),
    fatherName: new FormControl("", [Validators.required, Validators.maxLength(30), Validators.pattern('^[a-zA-Z ]*$')]),
    address: new FormControl("", [Validators.required, Validators.maxLength(100), Validators.pattern(/^[^`~!@#$%\^&*()_+={}|[\]\\:';"<>?]*$/)]),
    zipCode: new FormControl("", [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{6}$")]),
    email: new FormControl("", [Validators.required, Validators.pattern("[a-zA-Z0-9.-_]{1,}@[a-zA-Z.-]{2,}[.]{1}[a-zA-Z]{2,}")]),
    phone: new FormControl("", [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")])
  })

  educationalForm = this.FormBuilderRef.group({
    degree: new FormControl("", [Validators.required]),
    major: new FormControl("", [Validators.required, Validators.maxLength(70)]),
    institute: new FormControl("", [Validators.required, Validators.maxLength(70)])
  })

  employmentForm = this.FormBuilderRef.group({
    role: new FormControl("", [Validators.required, Validators.maxLength(70), Validators.pattern(/^[^`~!@#$%\^*_+={}|[\]\\;"<>?]*$/)]),
    category: new FormControl("", [Validators.required, Validators.maxLength(70), Validators.pattern(/^[^`~!@#$%\^*_+={}|[\]\\;"<>?]*$/)]),
    description: new FormControl("", [Validators.required, Validators.maxLength(256), Validators.pattern(/^[^`~!@#$%\^*_+={}|[\]\\;"<>?]*$/)])
  })

  projectForm = this.FormBuilderRef.group({
    projectName: new FormControl("", [Validators.required, Validators.maxLength(60), Validators.pattern(/^[^`~!@#$%\^*_+={}|[\]\\';"<>?]*$/)]),
    projectDescription: new FormControl("", [Validators.required, Validators.maxLength(512), Validators.pattern(/^[^`~!@#$%\^*_+={}|[\]\\;"<>?]*$/)]),
    stack: new FormControl("", [Validators.required]),
    role: new FormControl("", [Validators.required]),
    reportedTo: new FormControl("", [Validators.required, Validators.maxLength(30), Validators.pattern(/^[^`~!@#$%\^*()_+={}|[\]\\:;"<>?]*$/)]),
    checked: new FormControl(""),

  })

  frontEndStatus: boolean = true
  backendStatus: boolean = true
  fullStackStatus: boolean = true
  stackValue(arg: any) {
    if (arg == 'react' || arg == 'angular') {
      this.frontEndStatus = true
      this.backendStatus = false
      this.fullStackStatus = false
    }
    else if (arg == 'mern' || arg == 'mean') {
      this.frontEndStatus = false
      this.backendStatus = false
      this.fullStackStatus = true
    }
    else {
      this.frontEndStatus = false
      this.backendStatus = true
      this.fullStackStatus = false
    }
  }
  endDateStatus: boolean = true

  checkBox() {
    if (this.projectForm.value.checked) {
      this.endDateStatus = false
      this.endYear = 'current'
    }
    else this.endDateStatus = true
  }

  startingYearMonthChild(startYearData: any) {
    if (startYearData.length != 7) this.startYear = `0${startYearData}`
    else this.startYear = startYearData
  }

  endingYearMonthChild(endYearData: any) {
    if (endYearData.length != 7) this.endYear = `0${endYearData}`
    else this.endYear = endYearData
  }

  aboutSubmit(): void {
    console.log('lklklk',this.data.id);
    
    this.aboutForm.markAllAsTouched();
    if (this.aboutForm.valid) {
      let temp = { about: this.aboutForm.value.about,UUID:this.httpRef.id,id:this.data.id.id, profilePictureUrl:this.data.id.profilePictureUrl }

      this.httpRef.aboutEditData('ProfileDetails',this.data.id.id,temp).subscribe(result => null)
      this.dialogRef1.close()
    }
  }

  personalDetailsubmit(): void {

    console.log("gbgbgb, ",this.startYear);
    
    this.personalDetailsForm.markAllAsTouched();
    if (this.personalDetailsForm.valid) {
      let temp = { ...this.personalDetailsForm.value, doj: this.startYear,UUID:this.httpRef.id,id:this.data.id }
      this.httpRef.addNewPersonalData('PersonalDetails', temp,this.httpRef.id).subscribe(result => null)
      this.startYear = ''
      // this.httpRef.yearPickerMonth=''
      // this.httpRef.yearPickerYear=''
      this.dialogRef1.close()
    }
  }

  projectSubmit() {
    this.projectForm.markAllAsTouched();
    if (this.projectForm.valid) {
      let temp = { ...this.projectForm.value, endYear: this.endYear, startYear: this.startYear,uuid:this.httpRef.id }
      this.httpRef.addNewData('ProjectDetails', temp).subscribe(result => null)
      this.endYear = ''
      this.startYear = ''
      this.dialogRef1.close()
    }
  }

  projectEditSubmit(){
    this.projectForm.markAllAsTouched();
    if (this.projectForm.valid) {
      let temp = { ...this.projectForm.value, endYear: this.endYear, startYear: this.startYear,uuid:this.httpRef.id,id:this.data.id.id }
      this.httpRef.editProjectData('ProjectDetails',this.data.id.id, temp).subscribe(result => null)
      this.endYear = ''
      this.startYear = ''
      this.dialogRef1.close()
    }
  }

  educationalSubmit() {
    this.educationalForm.markAllAsTouched();
    if (this.educationalForm.valid) {
      let temp = { ...this.educationalForm.value, endYear: this.endYear, startYear: this.startYear ,uuid:this.httpRef.id}
      this.httpRef.addNewData('EducationalDetails', temp).subscribe(result => null)
      this.endYear = ''
      this.startYear = ''
      this.dialogRef1.close()
    }
  }

  educationalEditSubmit(){
    console.log('lllllll');
    
    this.educationalForm.markAllAsTouched();
    if (this.educationalForm.valid) {
      let temp = { ...this.educationalForm.value, endYear: this.endYear, startYear: this.startYear,uuid:this.httpRef.id,id:this.data.id.id }
      this.httpRef.editProjectData('EducationalDetails',this.data.id.id, temp).subscribe(result => null)
      this.endYear = ''
      this.startYear = ''
      this.dialogRef1.close()
    }
  }

  employmentSubmit() {
    this.employmentForm.markAllAsTouched();
    if (this.employmentForm.valid) {
      let temp = { ...this.employmentForm.value, endYear: this.endYear, startYear: this.startYear,uuid:this.httpRef.id }
      this.httpRef.addNewData('EmploymentDetails', temp).subscribe(result => null)
      this.endYear = ''
      this.startYear = ''
      this.dialogRef1.close()
    }
  }

  employmentEditSubmit(){
    this.employmentForm.markAllAsTouched();
    if (this.employmentForm.valid) {
      let temp = { ...this.employmentForm.value, endYear: this.endYear, startYear: this.startYear,uuid:this.httpRef.id,id:this.data.id.id }
      this.httpRef.editProjectData('EmploymentDetails',this.data.id.id, temp).subscribe(result => null)
      this.endYear = ''
      this.startYear = ''
      this.dialogRef1.close()
    }
  }

  cancel(): void {
    // this.httpRef.yearPickerMonth=''
    // this.httpRef.yearPickerYear=''
    this.dialogRef1.close()
  }
}