import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from 'src/services/quiz.service';
import { IQuestionData, IchooseObject, IchoosedAnswer, IinitialData } from './successQuiz.model'

@Component({
  selector: 'app-success-quiz',
  templateUrl: './success-quiz.component.html',
  styleUrls: ['./success-quiz.component.scss']
})
export class SuccessQuizComponent {
  questionText: string = ""
  questionData: IQuestionData[] = []
  allData: IQuestionData[] = []
  givenIndex!: number
  questionNumber!: number
  ChoosedAnswer!: string
  choosedAnswerArray: IchoosedAnswer[] = []
  answerobject!: IchoosedAnswer
  correctAnswerCount!: number
  wrongAnswerCount!: number
  initflag: boolean = true;
  successFlag: boolean = false;
  chooseObject: IchooseObject = {}
  spinner: boolean = true
  quizGuard: boolean = false
  initialData!: IinitialData
  prevButton!: boolean
  nextButton!: boolean
  submitButton: boolean = false
  questionsInit: boolean = true //
  display: any;
  NotChoosed!: number
  successMessage: boolean = false
  timeoutMessage: boolean = false
  withOptions: boolean = true
  withOutOptions: boolean = false   //--working
  constructor(private quizService: QuizService, private routeRef: Router) {
    this.initialData = this.quizService.initialData
    this.submitButton = true

  }
  ngOnInit(): void {
    // this.prevButton = false
    this.InitialData()
  }
  InitialData(): void {
    this.submitButton = true
    this.quizService.getData(this.initialData.languages, this.initialData.levels, this.initialData.No_of_Questions).subscribe((result: any) => {
      this.allData = result.data
      // console.log("this.allData ",this.allData );
      this.oneQuestion();
    });
    this.prevButton = true
    // this.prevButton = false
    this.submitButton = true
  }
  oneQuestion(count: number = 1, page: number = 1): void {
    this.givenIndex = page
    this.submitButton = true
    if (this.givenIndex == 1) {
      this.prevButton = true
      // this.prevButton = false
    }
    this.questionNumber = page;
    this.quizService.getquestion(count, page).subscribe((result: any) => {
      this.timer(this.allData.length);
      this.questionData = result.list
      console.log("this.questionData ", this.questionData);
      this.questionData.forEach((element: any) => {
        if (element.optionA == "null" || element.optionB == "null" || element.optionC == "null" || element.optionD == "null") {
          this.withOptions = false
          this.withOutOptions = true
        } else {
          this.withOptions = true
          this.withOutOptions = false
        }
      })
      this.spinner = false
    })
    if (this.givenIndex > 1) {
      this.prevButton = false
      // this.prevButton = true
    }
    if (this.givenIndex == this.allData.length) {
      this.nextButton = true
      // this.prevButton = true
    } else {
      this.nextButton = false

    }
  }
  previous(): void {
    if (this.givenIndex > 1) {
      this.prevButton = false
      // this.prevButton = true
      this.questionNumber = this.givenIndex - 1; 
      // this.questionData = [this.allData[this.givenIndex]]
      this.questionData = [this.allData[this.questionNumber ]] //Changed the bug in prec function
      console.log("this.questionData ",this.questionNumber,"this.allData[this.givenIndex]",this.allData[this.givenIndex]);
      this.questionData.forEach((element: any) => {
        if (element.optionA == "null" || element.optionB == "null" || element.optionC == "null" || element.optionD == "null") {
          this.withOptions = false
          this.withOutOptions = true
        } else {
          this.withOptions = true
          this.withOutOptions = false
        }
      })
      this.givenIndex--
    }
    if (this.givenIndex == 1) {
      this.prevButton = true
      // this.prevButton = false
    }
    if (this.givenIndex < this.allData.length) {
      this.nextButton = false
      // this.prevButton = true
      this.questionNumber = this.givenIndex;
      this.questionData = [this.allData[this.givenIndex - 1]]
      console.log("this.questionData ", this.questionData);
      this.questionData.forEach((element: any) => {
        if (element.optionA == "null" || element.optionB == "null" || element.optionC == "null" || element.optionD == "null") {
          this.withOptions = false
          this.withOutOptions = true
        } else {
          this.withOptions = true
          this.withOutOptions = false
        }
      })
    }
  }
  next(): void {
    if (this.givenIndex == this.allData.length) {
      this.nextButton = true
    } else {
      this.nextButton = false
      this.questionNumber = this.givenIndex + 1;
      this.questionData = [this.allData[this.givenIndex]]
      console.log("this.questionData ", this.questionData);
      this.questionData.forEach((element: any) => {
        if (element.optionA == "null" || element.optionB == "null" || element.optionC == "null" || element.optionD == "null") {
          this.withOptions = false
          this.withOutOptions = true
        } else {
          this.withOptions = true
          this.withOutOptions = false
        }
      })
      this.givenIndex++
      if (this.givenIndex == this.allData.length) {
        this.nextButton = true
        // this.prevButton = true
        this.questionData.forEach((element: any) => {
          if (element.optionA == "null" || element.optionB == "null" || element.optionC == "null" || element.optionD == "null") {
            this.withOptions = false
            this.withOutOptions = true
          } else {
            this.withOptions = true
            this.withOutOptions = false
          }
        })
      }
    }
    if (this.givenIndex > 1) {
      this.prevButton = false
      // this.prevButton = true
    }
  }
  ChoosedAnswers(event: any): void {
    const value = event.target.value
    this.ChoosedAnswer = event.target.value;
    this.answerobject = { "questionNumber": this.questionNumber, "ChoosedAnswer": this.ChoosedAnswer }
    this.chooseObject[this.questionNumber.toString()] = this.ChoosedAnswer;
    console.log("this.ChoosedAnswer",this.ChoosedAnswer);
    let flag = true
    this.choosedAnswerArray.forEach((ele: IchoosedAnswer, ind: number): void => {
      if (ele.questionNumber == this.questionNumber && this.ChoosedAnswer !== undefined) {
        flag = false
        ele.ChoosedAnswer = this.ChoosedAnswer
      }
    })
    if (this.ChoosedAnswer !== undefined && flag) {
      this.choosedAnswerArray.push(this.answerobject)
    }
    if (this.choosedAnswerArray.length == this.allData.length) {
      this.submitButton = false
    }
  }
  answerChecking(id: number = 1): void {
    this.submitButton = true
    this.correctAnswerCount = 0
    this.wrongAnswerCount = 0
    this.NotChoosed = 0
    this.choosedAnswerArray.forEach((element: IchoosedAnswer): void => {
      this.allData.forEach((ele: any) => {
        if (element.questionNumber == ele.id) {
          if (element.ChoosedAnswer == ele.answers) {
            this.correctAnswerCount += 1
          } else if (element.ChoosedAnswer != ele.answers) {
            this.wrongAnswerCount += 1
          }
        }
      })
    })
    if (id === 1) {
      this.successMessage = true
    } else {
      this.successMessage = false
    }

    this.NotChoosed = this.allData.length - (this.correctAnswerCount + this.wrongAnswerCount);
    this.quizService.successCount = this.correctAnswerCount
    this.quizService.WrongAnswerCount = this.wrongAnswerCount
    this.questionsInit = false
  }
  quit(): void {
    this.submitButton = true
    localStorage.setItem("backGuard", JSON.stringify(true))
    this.routeRef.navigate(["user/quiz"])
  }
  backtoQuiz(): void {
    this.routeRef.navigate(["user/quiz"])
  }
  playAgain(): void {
    this.InitialData()
    this.chooseObject = {}
    this.questionsInit = true
  }
  timer(minute: number): void {
    let seconds: number = minute * 60;
    let textSec: any = '0';
    let statSec: number = 60;

    const prefix = minute < 10 ? '0' : '';

    const timer = setInterval(() => {
      seconds--;
      if (statSec != 0) statSec--;
      else statSec = 59;

      if (statSec < 10) {
        textSec = '0' + statSec;
      } else textSec = statSec;

      this.display = `${prefix}${Math.floor(seconds / 60)}:${textSec}`;

      if (seconds == 0) {
        console.log('finished');
        this.timeoutMessage = true
        this.successMessage = false
        this.answerChecking(2)
        clearInterval(timer);
      }
    }, 1000);
  }
  timeoutMessages(): void {
    this.successMessage = true
    this.timeoutMessage = false
  }
}
