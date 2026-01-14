import { AsyncPipe, CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UserProfileComponent } from './user-profile/user-profile.component';
// import { InterviewDetailsComponent } from './interview-details/interview-details.component';
import { RouterModule, Routes } from "@angular/router";
import { PagesComponent } from "./pages.component";
import { HomeComponent } from './home/home.component';
import { UserEventsComponent } from './user-events/user-events.component';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import {FormsModule} from '@angular/forms';
// import {  ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
// import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { DatePipe } from '@angular/common';
import {MatTableModule} from '@angular/material/table';
import { NgbTimepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { MatDialogModule} from '@angular/material/dialog';
import { MatPaginatorModule} from '@angular/material/paginator';import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatListModule } from "@angular/material/list";
import {MatGridListModule} from '@angular/material/grid-list';
import { ActiveGuard } from "src/guard-active.guard";
import { InterviewDetailsComponent } from "./interview-details/interview-details.component";
import { QuizComponent } from './quiz-page/quiz/quiz.component';
import { SuccessQuizComponent } from './quiz-page/success-quiz/success-quiz.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatRadioModule} from '@angular/material/radio';
import { AddQuizQuestionComponent } from './add-quiz-question/add-quiz-question.component';
// import { FullCalendarModule } from '@fullcalendar/angular';
import { HolidaysListComponent } from './holidays-list/holidays-list.component';
import { SoftwarePolicyComponent } from './software-policy/software-policy.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { ImageUploaderComponent } from "../@core/dialog/image-uploader/image-uploader.component";
import {MatTooltipModule} from '@angular/material/tooltip';


const router: Routes = [
  {
    path: '', component: PagesComponent ,
    
   canActivate:[ActiveGuard],
    
    children: [
      {path:'software',component:SoftwarePolicyComponent},
      {path:'holiday',component:HolidaysListComponent},
      { path: 'home', component: HomeComponent },
      {path:'interviewDetails',component:InterviewDetailsComponent},
      { path: 'profile', component: UserProfileComponent },
      { path: 'event', component: UserEventsComponent },
      { path: 'quiz', component: QuizComponent },
      { path: 'successQuiz', component: SuccessQuizComponent },
      { path: 'addQuizQuestion', component: AddQuizQuestionComponent },
      { path: '', redirectTo: 'home', pathMatch: "full" },
    ]
   
  },
]

@NgModule({
  declarations: [
    UserProfileComponent,
    HomeComponent,
    UserEventsComponent,
    QuizComponent,
    SuccessQuizComponent,
    AddQuizQuestionComponent,
    HolidaysListComponent,
    SoftwarePolicyComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(router),
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    FormsModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    MatInputModule,
    MatListModule,
    MatMenuModule,
    MatSelectModule,
    DatePipe,
    MatTableModule,
    NgbTimepickerModule,
    MatDialogModule,
    MatPaginatorModule,
    MatCardModule,
    MatChipsModule,
    MatAutocompleteModule,
    AsyncPipe,
    MatGridListModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    // FullCalendarModule,
    MatSlideToggleModule,
    MatTooltipModule
  ]

})

export class PagesModule { }