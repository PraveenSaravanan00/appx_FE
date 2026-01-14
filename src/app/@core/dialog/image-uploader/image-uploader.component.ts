import { Component, Inject, ViewChild } from '@angular/core';
import { ImageTransform } from 'ngx-image-cropper';
import { ImageCropperComponent, ImageCroppedEvent, LoadedImage } from 'ngx-image-cropper';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { image } from 'html2canvas/dist/types/css/types/image';
import { ProfileAddDialogComponent } from 'src/app/@core/dialog/profile-add-dialog/profile-add-dialog.component';
import { UserProfileService } from 'src/services/user-profile.service';

@Component({
  selector: 'app-image-uploader',
  templateUrl: './image-uploader.component.html',
  styleUrls: ['./image-uploader.component.scss']
})
export class ImageUploaderComponent {
  imageChangedEvent: Event | null = null;
  croppedImage: SafeUrl = '';
  constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef1: MatDialogRef<ImageUploaderComponent>, private FormBuilderRef: FormBuilder, private sanitizer: DomSanitizer) {
    
    console.log('jj',this.data);
    
    this.imageChangedEvent = this.data

  }

  // fileChangeEvent(event: Event): void {
  //   console.log('hhhhh');

  //     this.imageChangedEvent = event;
  // }

  imageCropped(event: ImageCroppedEvent | any) {
    // Convert the cropped image to base64 format
    this.convertToBase64(event.base64 as string);
  }

  convertToBase64(image: string) {
    const byteCharacters = atob(image.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'image/jpeg' });

    // Read the blob as base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      this.croppedImage = this.sanitizer.bypassSecurityTrustUrl(base64data);
      console.log(base64data); // Here's your base64 encoded image
    };
    reader.readAsDataURL(blob);
  }

  imageLoaded(image: LoadedImage) {
    // show cropper
  }

  cropperReady() {
    // cropper ready
  }

  loadImageFailed() {
    // show message
  }
  yes(): void {
    this.dialogRef1.close(this.data = {link:this.croppedImage,status:true})
    
  }

  no(): void {
    // this.imageChangedEvent=null
    this.dialogRef1.close(this.data = {link:this.croppedImage,status:false})
  }
}
