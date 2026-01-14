import { Injectable } from '@angular/core';
import { environment } from '../environments/environments';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class InterviewDetailsService {
  baseUrl: string = environment.apiUrl

  constructor(private http: HttpClient) { }


  interviewMailSend(data: any) {
    return this.http.post(`${this.baseUrl}/user/AppxRegisters/interview_mail`, data)
  }

  getAllData(id: string | null) {
    return this.http.get(`${this.baseUrl}/api/InterviewDetails/${id}`)
  }
  addInterviewData(data: any) {
    console.log("add interview service ", data);
    return this.http.post(`${this.baseUrl}/api/InterviewDetails`, data)
  }
  updateData(id: string | null, data: any) {
    console.log("service data", data)
    return this.http.put(`${this.baseUrl}/api/InterviewDetails/${id}`, data)
  }

  deleteData(id: string | null) {
    return this.http.delete(`${this.baseUrl}/api/InterviewDetails/${id}`)
  }
  bdeData() {
    return this.http.get(`${this.baseUrl}/user/Bdes`);
  }

  filterData(id: string | null, bde: string, round: string, status: string, techStack: string, start: string, end: string) {
    return this.http.get(`${this.baseUrl}/api/InterviewDetails/filter/${id}?bde=${bde}
    &round=${round}&status=${status}&techstack=${techStack}&start=${start}&end=${end}`);
  }
}
