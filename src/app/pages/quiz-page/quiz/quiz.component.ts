import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from 'src/services/quiz.service';
import { Ilanguage, Iimage } from './quiz.model';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent {
  startQuizArray!: FormArray
  initialButton: boolean = false;
  languages: string[] = ["Angular", "React", "DotNet"];
  imageLanguages: Ilanguage[] = [{
    "language": "Angular"
    , "image": "../../../assets/images/angularLogo.png"
  },
  {
    "language": "React"
    , "image": "../../../assets/images/reactLogo.png"
  },
  {
    "language": "DotNet"
    , "image": "../../../assets/images/dotnet.jpg"
  }
  ]
  imageLevels: Iimage[] = [
    { levelName: "beginner", levelImage: "../../../assets/images/beginnerLogo.jpg" }
    , { levelName: "except", levelImage: "../../../assets/images/experienceLogo.png" },
  ]
  levels: string[] = ["Beginner", "Except"];
  lanaguageFlag: boolean = true
  levelFlag: boolean = false
  NoOfQuestionsFlag: boolean = false
  No_of_Questions: number[] = [5, 10, 15, 25];
  quizGuard: boolean = false;
  languageName!: string
  level!: string
  constructor(private routerref: Router, private FormBuilderRef: FormBuilder, private quizserviceRef: QuizService) { }
  startQuizz = this.FormBuilderRef.group({
    No_of_Questions: new FormControl("", [Validators.required])
  })
  ngOnInit(): void {
    this.initialButton = false
  }
  LanguageImage(languageName: string): void {
    this.levelFlag = false
    if (languageName) {
      this.levelFlag = true
      this.lanaguageFlag = false
      this.languageName = languageName
    }
  }
  LevelImage(level: string): void {
    this.levelFlag = false
    this.lanaguageFlag = false
    this.NoOfQuestionsFlag = false
    if (level) {
      this.NoOfQuestionsFlag = true
      this.initialButton = true
      this.level = level
    }
  }
  startDetails(): void {
    this.startQuizz.markAllAsTouched();
    if (this.startQuizz.valid) {
      if (this.languageName !== "" && this.level !== "") {
        this.quizserviceRef.initialData = { languages: this.languageName, levels: this.level, No_of_Questions: this.startQuizz.value.No_of_Questions }
        this.routerref.navigate(["user/successQuiz"]);
      }
    }
  }
  addQuizQuestion(): void {
    this.routerref.navigate(["user/addQuizQuestion"]);
  }
}
