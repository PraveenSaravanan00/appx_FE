import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-video-player-dialog',
  templateUrl: './video-player-dialog.component.html',
  styleUrls: ['./video-player-dialog.component.scss']
})
export class VideoPlayerDialogComponent {
  constructor(private dialogRef1: MatDialogRef<VideoPlayerDialogComponent>,@Inject(MAT_DIALOG_DATA) public data: any){
    // this.videoSource=data.link
    console.log('link after dialog',this.videoSource);
    
  }
  videoSource: string = "https://drive.google.com/file/d/1bjP8cbnmlHOTmq4RuE3ykrdpw34rySYb/view?usp=drive_link";
  defaultVideo: string = 'https://vjs.zencdn.net/v/oceans.mp4';
  
  back():void{
    this.dialogRef1.close()
  }
}

