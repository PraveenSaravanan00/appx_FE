import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from 'src/services/quiz.service';

@Component({
  selector: 'app-add-quiz-question',
  templateUrl: './add-quiz-question.component.html',
  styleUrls: ['./add-quiz-question.component.scss']
})
export class AddQuizQuestionComponent {
  languages: string[] = ["Angular", "React", "DotNet"];
  levels: string[] = ["Beginner", "Except"];
  types: any[] = [{
    name: "withOptions",
    imageLink: "../../../assets/images/WithOptionsQuizimg.jpg",
    description: "Add Quiz Question with options"
  }, {
    name: "withOutOptions",
    imageLink: "../../../assets/images/WithoutOptionsQuizimg.jpg",
    description: "Add Quiz Question without options"
  }]
  type: any
  firstImageSuccess!: boolean
  secondImageSuccess!: boolean
  typeError: boolean = false
  initialValue: boolean = true
  withOptionValue: boolean = false
  withoutOptionValue: boolean = false
  constructor(private FormBuilderRef: FormBuilder, private routerref: Router, private quizserviceRef: QuizService) { }
  addQuizQuestion = this.FormBuilderRef.group({
    languages: new FormControl("", [Validators.required]),
    levels: new FormControl("", [Validators.required]),
  })
  addQuizQuestionWithOptions = this.FormBuilderRef.group({
    questions: new FormControl("", [Validators.required]),
    optionA: new FormControl(),
    optionB: new FormControl(),
    optionC: new FormControl(),
    optionD: new FormControl(),
    answers: new FormControl("", [Validators.required]),
  })
  addQuizQuestionWithOutOptions = this.FormBuilderRef.group({
    questions: new FormControl("", [Validators.required]),
    answers: new FormControl("", [Validators.required]),
  })
  quizOptions(type: any) {
    if (type.name == "withOptions") {
      this.firstImageSuccess = true
      this.secondImageSuccess = false
    }
    if (type.name == "withOutOptions") {
      this.secondImageSuccess = true
      this.firstImageSuccess = false
    }
    this.type = type
    this.typeError = false
  }
  addQuizQuestions() {
    let typeflag = false
    if (this.type === "" || typeof this.type == "undefined") {
      this.typeError = true
      typeflag = false
    } else {
      typeflag = true
    }
    this.addQuizQuestion.markAsTouched
    if (this.addQuizQuestion.valid) {
      if (typeflag) {
        this.typeError = false
        if (this.type.name == "withOptions") {
          this.initialValue = false
          this.withOptionValue = true
          this.withoutOptionValue = false
        }
        else if (this.type.name == "withOutOptions") {
          this.initialValue = false
          this.withOptionValue = false
          this.withoutOptionValue = true
        }
      }
    }
  }
  withoptions() {
    this.addQuizQuestionWithOptions.markAllAsTouched
    if (this.addQuizQuestionWithOptions.valid) {
      const questionData = { ...this.addQuizQuestionWithOptions.value, ...this.addQuizQuestion.value }
      this.quizserviceRef.addQuizQuestion(questionData).subscribe()
      this.initialValue = true
      this.withOptionValue = false
      this.withoutOptionValue = false
      this.addQuizQuestion.reset()
      this.addQuizQuestionWithOptions.reset()
    }
  }
  withOutOptions() {
    this.addQuizQuestionWithOutOptions.markAllAsTouched
    if (this.addQuizQuestionWithOutOptions.valid) {
      const questionData = { ...this.addQuizQuestionWithOutOptions.value, ...this.addQuizQuestion.value }
      this.quizserviceRef.addQuizQuestion(questionData).subscribe()
      this.initialValue = true
      this.withOptionValue = false
      this.withoutOptionValue = false
      this.addQuizQuestion.reset()
      this.addQuizQuestionWithOutOptions.reset()
    }
  }
  addwithOptions() {
    this.addQuizQuestionWithOptions.markAllAsTouched
    if (this.addQuizQuestionWithOptions.valid) {
      const questionData = { ...this.addQuizQuestionWithOptions.value, ...this.addQuizQuestion.value }
      this.quizserviceRef.addQuizQuestion(questionData).subscribe()
      this.initialValue = false
      this.withOptionValue = true
      this.withoutOptionValue = false
      this.addQuizQuestionWithOptions.reset()
    }
  }
  addwithOutOptions() {
    this.addQuizQuestionWithOutOptions.markAllAsTouched
    if (this.addQuizQuestionWithOutOptions.valid) {
      const questionData = { ...this.addQuizQuestionWithOutOptions.value, ...this.addQuizQuestion.value }
      this.quizserviceRef.addQuizQuestion(questionData).subscribe()
      this.initialValue = false
      this.withOptionValue = false
      this.withoutOptionValue = true
      this.addQuizQuestionWithOutOptions.reset()
    }
  }
}
