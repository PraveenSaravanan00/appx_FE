import { Component } from '@angular/core';
import { trigger, transition, animate, style, state } from '@angular/animations';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { UserConfirmationDialogComponent } from '../@core/dialog/user-confirmation-dialog/user-confirmation-dialog.component';
import { UserProfileService } from 'src/services/user-profile.service';
import { LoginService } from 'src/services/login.service';
import { FormControl } from '@angular/forms';
import { GlobalServiceService } from 'src/services/global-service.service';

@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.scss'],
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('220ms ease-in', style({ transform: 'translateX(0%)', 'opacity': 1 }))
      ]),

      transition(':leave', [
        style({ transform: 'translateX(0%)', opacity: 1 }),
        animate('0ms ease-in', style({ transform: 'translateX(100%)', 'opacity': 0 }))
      ])
    ])
  ]
})
export class PagesComponent {
  constructor(private routeRef: Router, private routeRef1: ActivatedRoute, public dialog: MatDialog,private httpUserRef:UserProfileService,public loginRef:LoginService, public globalServRef:GlobalServiceService) { }
  isExpanded: boolean = false
  homeColorStatus: boolean = true
  eventColorStatus: boolean = false
  profileColorStatus: boolean = false
  QuizColorStatus:boolean=false
  holidayColorStatus:boolean=false
  interviewColorStatus:boolean=false
  softwareColorStatus:boolean=false
  navBarStatus: boolean = true
  navBarDivStatus: boolean = false
  enabled = new FormControl(true);
  shadowStatus:boolean=true

  ngOnInit(){
    localStorage.setItem("RoutingStatus", JSON.stringify(false))
    localStorage.setItem("loginStatus", JSON.stringify(true))
    localStorage.setItem("thirdStatus", JSON.stringify(false))
 
  }

  ngAfterContentChecked() {
    if(this.loginRef.themeColor){
      this.shadowStatus=true
    }else{
      this.shadowStatus=false
    }
  }

//   ngAfterContentChecked(){
//     if(this.loginRef.themeColor){
//          document.documentElement.style.setProperty('--theme-color','white' );
//    }else{
//      document.documentElement.style.setProperty('--theme-color','#1D2A35' );
//      document.documentElement.style.setProperty('--theme-color4','#15202B' );
     

//    }
//  }
  sideBar = () => {
    this.navBarStatus = !this.navBarStatus
    this.navBarDivStatus = !this.navBarDivStatus
  }

  sideBarClose = () => {
    this.navBarStatus = true
    this.navBarDivStatus = false
  }

  homeColor = () => {
    this.eventColorStatus = false
    this.profileColorStatus = false
    this.homeColorStatus = true
    this.QuizColorStatus=false
    this.holidayColorStatus=false
    this.interviewColorStatus=false
    this.softwareColorStatus=false
  }

  eventColor = () => {
    this.profileColorStatus = false
    this.homeColorStatus = false
    this.eventColorStatus = true
    this.QuizColorStatus=false
    this.holidayColorStatus=false
    this.interviewColorStatus=false
    this.softwareColorStatus=false
  }

  accountColor = () => {
    this.homeColorStatus = false
    this.eventColorStatus = false
    this.profileColorStatus = true
    this.QuizColorStatus=false
    this.holidayColorStatus=false
    this.interviewColorStatus=false
    this.softwareColorStatus=false
  }
  quizColor(){
    this.homeColorStatus = false
    this.eventColorStatus = false
    this.profileColorStatus = false
    this.QuizColorStatus=true
    this.holidayColorStatus=false
    this.interviewColorStatus=false
    this.softwareColorStatus=false
  }
  interviewColor(){
    this.homeColorStatus = false
    this.eventColorStatus = false
    this.profileColorStatus = false
    this.QuizColorStatus=false
    this.holidayColorStatus=false
    this.interviewColorStatus=true
    this.softwareColorStatus=false
  }

  holidayColor(){
    this.homeColorStatus = false
    this.eventColorStatus = false
    this.profileColorStatus = false
    this.QuizColorStatus=false
    this.holidayColorStatus=true
    this.interviewColorStatus=false
    this.softwareColorStatus=false
  }

  softwareColor(){
    this.homeColorStatus = false
    this.eventColorStatus = false
    this.profileColorStatus = false
    this.QuizColorStatus=false
    this.holidayColorStatus=false
    this.interviewColorStatus=false
    this.softwareColorStatus=true
  }
  handleSidebarToggle = () => this.isExpanded = !this.isExpanded

  deletedDate(): void {
    const dialogRef1 = this.dialog.open(UserConfirmationDialogComponent, {
      disableClose: true,
    });

    dialogRef1.afterClosed().subscribe(result => {
      dialogRef1.close()
      if (result) {        
        localStorage.removeItem("token")
        this.loginRef.themeColor=true
        localStorage.setItem("loginStatus", JSON.stringify(false))
        localStorage.setItem("thirdStatus", JSON.stringify(true))
        localStorage.setItem("RoutingStatus", JSON.stringify(true))
        this.routeRef.navigate(['login'])
      }
    })
  }

}