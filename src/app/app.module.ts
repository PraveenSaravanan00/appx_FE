import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthComponent } from './auth/auth.component';
import { PagesComponent } from './pages/pages.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogModule } from '@angular/material/dialog';
import { PageNotFoundComponent } from './@core/miscellaneous/page-not-found/page-not-found.component';
import { UserConfirmationDialogComponent } from './@core/dialog/user-confirmation-dialog/user-confirmation-dialog.component';
import { ProfileAddDialogComponent } from './@core/dialog/profile-add-dialog/profile-add-dialog.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { InfoDetailsComponent } from './@core/dialog/info-details/info-details.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AddInterviewFormComponent } from './@core/dialog/add-interview-form/add-interview-form.component'; import { MatDividerModule } from '@angular/material/divider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { YearPickerComponent } from './@core/components/year-picker/year-picker.component';
import { NgbAlertModule, NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { ProfileDescriptionComponent } from './@core/dialog/profile-description/profile-description.component';
import { AddSkillsComponent } from './@core/dialog/add-skills/add-skills.component';
import { AsyncPipe } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { WildCardComponent } from './wild-card/wild-card.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DeleteConfirmationDialogComponent } from './@core/dialog/delete-confirmation/delete-confirmation-dialog/delete-confirmation-dialog.component';
import { MatRadioModule } from '@angular/material/radio';
import { VideoPlayerDialogComponent } from './@core/dialog/video-player-dialog/video-player-dialog.component';
import { ImageUploaderComponent } from './@core/dialog/image-uploader/image-uploader.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import {MatTooltipModule} from '@angular/material/tooltip';
import { TimesheetDialogComponent } from './@core/dialog/timesheet-dialog/timesheet-dialog.component';
import { StringSlicePipePipe } from './string-slice-pipe.pipe';

@NgModule({
  declarations: [
    AppComponent,
    AuthComponent,
    PagesComponent,
    PageNotFoundComponent,
    UserConfirmationDialogComponent,
    ProfileAddDialogComponent,
    YearPickerComponent,
    ProfileDescriptionComponent,
    AddSkillsComponent,
    WildCardComponent,
    DeleteConfirmationDialogComponent,

    InfoDetailsComponent,
    AddInterviewFormComponent,
    VideoPlayerDialogComponent,
    ImageUploaderComponent,
    TimesheetDialogComponent,
    StringSlicePipePipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    NgbModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatSelectModule,
    MatFormFieldModule,
    MatSidenavModule,
    MatListModule,
    MatCardModule,
    MatMenuModule,
    MatAutocompleteModule,
    MatInputModule,
    MatDialogModule,
    MatDividerModule,
    MatCheckboxModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgbAlertModule,
    NgbDatepickerModule,
    MatChipsModule,
    MatListModule,
    MatRadioModule,
    MatAutocompleteModule,
    AsyncPipe,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    ImageCropperModule,
    MatTooltipModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
