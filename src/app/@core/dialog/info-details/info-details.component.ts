import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { InterviewDetailsService } from 'src/services/interview-details.service';

@Component({
  selector: 'app-info-details',
  templateUrl: './info-details.component.html',
  styleUrls: ['./info-details.component.scss']
})
export class InfoDetailsComponent {
  interviewDate!:string
  resource!:string
  bde!:string
  techStack!:string
  experience!:string
  round!:string
  interviewer!:string
  client!:string
  status!:string
  recording!:string
  feedback!:string
  tempVariable:any
constructor( private interviewDetailsRef: InterviewDetailsService,private addinterviewDetailsRef :MatDialogRef<InfoDetailsComponent>,@Inject(MAT_DIALOG_DATA) public data: any){
  this.information()
}
information(){
  // console.log("data",this.data);
  this. interviewDate=this.data.date
  this.resource=this.data.resource
  this.bde=this.data.bde
  this.techStack=this.data.techStack
  this.experience=this.data.experience
  this.round=this.data.round
  this.interviewer=this.data.interviewer
  this.client=this.data.client
  this. status=this.data.status
  this.recording=this.data.recording
  this.feedback=this.data.feedback
}
}



