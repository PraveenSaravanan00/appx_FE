import { Component, ElementRef, TemplateRef, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LoginService } from 'src/services/login.service';
import { UserProfileService } from 'src/services/user-profile.service';
import { ToastService } from 'src/services/toast.service';

interface ILogindata {
  email: string
  password: string
}

interface IData {
  email: string
  firstName: string
  git_id: string
  joinedDate: string
  lastName: string
  linkedIn_id: string
  location: string
  password: string
  position: string
  profile_picture: string
  skills: string[]
  __v: number
  id: string
}

interface ITokenSuccess {
  message: string
  data: IData
  accessToken: string
  refreshToken: string
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  toastService = inject(ToastService);
  otpIsStatus: boolean = true
  otpText: string = 'Sent Otp'
  otpArray: any[] = []
  currentOtp: any
  spinnerStatus: boolean = false
  otpStatus: boolean = false
  hide: boolean = true;
  resethide: boolean = true
  initvalue: boolean = true
  forgetPassword: boolean = false
  twoStepVerification: boolean = false
  resetPassword: boolean = false
  twoverificationArray: any[] = ['', '', '', '']
  loginData: ILogindata = {
    email: "",
    password: ""
  }
  loginFlag!: boolean
  tokens!: ITokenSuccess
  validationPassword: string = "Enter the password";
  loginResult: any
  requestedEmail: any
  responsePassword: any
  newOnePassword: any
  bothStatus: boolean = true
  passwordPageShow: boolean = false
  otpEmail: any
  mailOtp: any
  requiredPassword: any

  myForm = this.FormBuilderRef.group({
    emailID: new FormControl("", [Validators.required, Validators.pattern("[a-zA-Z0-9.-_]{1,}@[a-zA-Z.-]{2,}[.]{1}[a-zA-Z]{2,}")]),
    password: new FormControl("", [Validators.required, Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z])(?=.*[^a-zA-Z0-9]).{8,}$/
    )]),
  })
  forgetPasswordForm = this.FormBuilderRef.group({
    emailToId: new FormControl("", [Validators.required, Validators.pattern("[a-zA-Z0-9.-_]{1,}@[a-zA-Z.-]{2,}[.]{1}[a-zA-Z]{2,}")])
  })

  otpCollectForm = this.FormBuilderRef.group({
    otp: new FormControl("", [Validators.required]),
    email: new FormControl("", [Validators.required, Validators.pattern("[a-zA-Z0-9.-_]{1,}@[a-zA-Z.-]{2,}[.]{1}[a-zA-Z]{2,}")]),
  })

  passwordChangeForm = this.FormBuilderRef.group({
    newPassword: new FormControl("", [Validators.required]),
    newConfirmPassword: new FormControl("", [Validators.required]),
  })

  @ViewChild('input', { static: false }) 
  set input(element: ElementRef<HTMLInputElement>) {
    if(element) {
      element.nativeElement.focus()
    }
 }
  constructor(private loginServiceRef: LoginService, private _snackBar: MatSnackBar, private FormBuilderRef: FormBuilder, private routerref: Router, private tokenRef: UserProfileService, private routeRef: Router, private toasterRef: ToastService) { }

  ngOnInit() {
    localStorage.setItem("RoutingStatus", JSON.stringify(false))
    this.otpIsStatus = true
    this.otpText = 'Send Otp'
    this.spinnerStatus = false
  }



  forgetPasswordShow(): void {
    this.initvalue = false
    this.forgetPassword = true
    this.passwordPageShow = false
  }

  backNav(): void {
    this.forgetPassword = false
    this.passwordPageShow = false
    this.otpStatus = false
    this.bothStatus = true
    this.routeRef.navigate([''])
  }

  openSnackBar(status: string, message: string): void {
    if (status === 'success') {
      this.toasterRef.openSnackBarSuccess(message)

    } else if (status === 'error') {
      this.toasterRef.openSnackBarError(message)

    }
  }

  signIn(): void {
    if (this.myForm.valid) {
      this.loginServiceRef.addLoginData(this.myForm.value).subscribe(result => {
        this.loginResult = result
      })

      setTimeout(() => {
        if (this.loginResult != undefined) {
          var tkn: any = this.loginResult
          this.tokenRef.token = tkn.token
          this.tokenRef.id = tkn.id
          this.tokenRef.role = tkn.role
          localStorage.setItem("empId", (this.loginResult.id))


          if (this.myForm.value.password != null && this.myForm.value.password != undefined) {
            this.tokenRef.password = this.myForm.value.password
            if (this.tokenRef.role == 'developer' || this.tokenRef.role == 'tester') {
              this.openSnackBar('success', 'successfully login')
              localStorage.setItem("RoutingStatus", JSON.stringify(true))
              this.routeRef.navigate(['user'])
            } else {
              this.openSnackBar('error', 'you are not a user')
              this.backNav()
            }
          }
        }
        else {
          this.openSnackBar('error', 'Enter Valid Email and Password')
        }
      }, 2000)
    }
    else {
      this.openSnackBar('error', 'Enter Valid Email and Password')
    }
  }

  goBackShow(): void {
    this.initvalue = true
    this.forgetPassword = false
  }

  sendResetLinkShow(): void {
    this.requestedEmail = this.forgetPasswordForm.value.emailToId
    this.loginServiceRef.getValidUser(this.requestedEmail).subscribe((result) => {
      this.responsePassword = result
      if (this.responsePassword != null) {
        this.initvalue = false
        this.forgetPassword = false
        this.twoStepVerification = true
        this.forgetPasswordForm.markAllAsTouched();
        if (this.forgetPasswordForm.valid) {
          const emailToId = {
            "emailToId": this.requestedEmail
          }
          this.loginServiceRef.getotp(emailToId).subscribe((result) => {
            this.mailOtp = result
          })
        }
      } else {
        this.openSnackBar('error', 'Enter Valid Email')
      }
    })
  }

  resendForgotOtp(): void {
    this.spinnerStatus = true
    const emailToId = {
      "emailToId": this.requestedEmail
    }
    this.loginServiceRef.getotp(emailToId).subscribe((result) => {
      this.mailOtp = result
      this.spinnerStatus = false
      this.openSnackBar('success', 'new otp sended to your email')
    })
  }



  verifyMyAccount(): void {
    let givenotp = ''
    this.otpArray.forEach((e, i) => givenotp += e)
    let GivenOTP = Number(givenotp)
    this.mailOtp
    if (this.mailOtp === GivenOTP) {
      this.initvalue = false
      this.forgetPassword = false
      this.twoStepVerification = false
      this.resetPassword = true
    } else {
      this.openSnackBar('error', 'Enter Valid otp')
      this.routeRef.navigate(['login'])
    }
  }

  backtoLogin(): void {
    this.initvalue = true
    this.forgetPassword = false
    this.twoStepVerification = false
    this.resetPassword = false
  }

  setNewPassword(): void {
    if (this.passwordChangeForm.valid) {
      if (this.passwordChangeForm.value.newPassword === this.passwordChangeForm.value.newConfirmPassword) {
        let temp = {
          "old_password": this.responsePassword.password,
          "new_password": this.passwordChangeForm.value.newPassword
        }
        this.loginServiceRef.passwordChange(temp).subscribe((result) => {
          this.newOnePassword = result
          if (this.newOnePassword !== null) {
            this.openSnackBar('success', 'successfully updated')
            this.forgetPassword = false
            this.passwordPageShow = false
            this.otpStatus = false
            this.bothStatus = true
            this.resetPassword=false
            this.otpArray.splice(0,this.otpArray.length)
            this.routeRef.navigate([''])

          } else {
            this.openSnackBar('error', 'error occurs')
            this.forgetPassword = false
            this.passwordPageShow = false
            this.otpStatus = false
            this.resetPassword=false
            this.bothStatus = true
            this.routeRef.navigate([''])
          }
        })
      }
      else {
        this.openSnackBar('error', 'new password and confirm password are not same')
      }
    } else {
      this.openSnackBar('error', 'fill all fields')
    }
  }

  moveToNext(event: any): void {
    const target = event.target;
    const val = target.value;
    let charCode = (event.which) ? event.which : event.keyCode
    if (isNaN(val) && charCode > 31 && (charCode < 48 || charCode > 57)) {
      target.value = "";
      return;
    }
    if (val != "") {
      const next = target.nextElementSibling;
      if (next) {
        next.focus();
      }
    }
    const targets = event.target;
    const key = event.key.toLowerCase();
    if (key == "backspace" || key == "delete") {
      targets.value = "";
      const prev = targets.previousElementSibling;
      if (prev) {
        prev.focus();
      }
      return;
    }
  }


  logWithOtp(): void {
    this.passwordPageShow = false
    this.bothStatus = false
    this.otpStatus = true
  }


  otpSubmit(): void {
    this.otpEmail = this.otpCollectForm.value.email
    this.loginServiceRef.getValidUser(this.otpEmail).subscribe((result) => {
      this.requiredPassword = result
    })
    setTimeout(() => {
      this.spinnerStatus = true
      if (this.requiredPassword != undefined) {
        const emailToId = {
          "emailToId": this.otpCollectForm.value.email
        }
        this.loginServiceRef.getotp(emailToId).subscribe((result) => {
          this.mailOtp = result
          if (this.mailOtp != undefined) {
            this.otpIsStatus = false
            this.spinnerStatus = false
            this.openSnackBar('success', 'otp send successfully')
            this.otpText = 'Resend Otp'
          }
        })
      } else {
        this.spinnerStatus = false
        this.openSnackBar('error', 'Enter Valid Email')
      }
    }, 2000);
  }


  otpFullSubmit(item: any, index: number): void {
    this.otpArray[index] = this.otpCollectForm.value.otp
  }

  otpfinalSubmit(): void {
    let givenotp = ''
    this.otpArray.forEach((e, i) => givenotp += e)
    let GivenOTP = Number(givenotp)
    this.mailOtp

    if (this.mailOtp === GivenOTP) {
      const data = {
        emailID: this.otpEmail,
        password: this.requiredPassword.password
      }
      this.loginServiceRef.addLoginData(data).subscribe(result => {
        var tkn: any = result
        this.tokenRef.token = tkn.token
        this.tokenRef.id = tkn.id
        this.tokenRef.role = tkn.role
        this.tokenRef.password = this.requiredPassword.password
        if (this.tokenRef.role == 'tester' || this.tokenRef.role == 'developer') {
          this.openSnackBar('success', 'Successfully login')
          localStorage.setItem("RoutingStatus", JSON.stringify(true))
          this.routeRef.navigate(['user'])
        } else {
          this.openSnackBar('error', 'you are not a user')
          this.backNav()
        }

      })
    }
    else {
      this.openSnackBar('error', 'Enter Valid Otp')
    }
  }


  passwordSubmit(): void {
    this.passwordPageShow = true
    this.bothStatus = false
  }
}