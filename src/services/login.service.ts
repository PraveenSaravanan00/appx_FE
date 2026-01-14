import { Injectable } from '@angular/core';
import { environment } from '../environments/environments';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  themeColor:boolean=true

  loginVariable:boolean=true
  baseUrl:string=environment.apiUrl
  constructor(private http:HttpClient) { }

  addLoginData(data:any){
    return this.http.post(`${this.baseUrl}/user/AppxRegisters/Login`,data)
  }
  getotp(data:any){
    return this.http.post(`${this.baseUrl}/user/AppxRegisters/SendMail`,data)
  }
  getValidUser(mail:any){
    return this.http.post(`${this.baseUrl}/user/AppxRegisters/mailCheck?mail=${mail}`,'')
  }
  passwordChange(data: any) {
    return this.http.post(`${this.baseUrl}/user/AppxRegisters/ResetPassword`, data)
  }
}
