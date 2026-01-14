import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environments';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  initialData:any
  baseURL: string =environment.apiUrl
  successCount!:number
    WrongAnswerCount!:number
  constructor(private http: HttpClient) { }
  getData(Languages:string,Levels:string,No_of_questions:number) {
    return this.http.get(`${this.baseURL}/getData?Languages=${Languages}&Levels=${Levels}&No_of_questions=${No_of_questions}`)
  }
  getquestion(count: number, page: number) {
        return this.http.get(`${this.baseURL}/getParticularQuestion?count=${count}&page=${page}`)
  }
  addQuizQuestion(data:any){
    console.log("add interview service ",data);
    return this.http.post(`${this.baseURL}/postData`,data)
  }
}


