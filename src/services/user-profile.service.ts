import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environments';
@Injectable({
  providedIn: 'root'
})
export class UserProfileService {
  baseUrl: string = environment.apiUrl
  
  id!: number;
  token: any
  role: any
  password:string=''
  constructor(private http: HttpClient) { 
    const empId: number = JSON.parse(localStorage.getItem('empId') || '[]');
      this.id=empId
  }

  profileDetailsPut(id:number,data:any){
    return this.http.put(`${this.baseUrl}/user/ProfileDetails/${id}`,data)
  }

  profileDetailsGet(id:number){
    return this.http.get(`${this.baseUrl}/user/ProfileDetails/${this.id}`)
  }
  resetPassword(data: any) {
    return this.http.post(`${this.baseUrl}/user/AppxRegisters/ResetPassword`, data)
  }
  deleteData(path: any, UUID: number) {
    return this.http.delete(`${this.baseUrl}/user/${path}/${UUID}`)
  }

  addNewData(path: any, data: any) {
    return this.http.post(`${this.baseUrl}/user/${path}`, data)
  }

  userView(path: any) {
    return this.http.get(`${this.baseUrl}/user/${path}/${this.id}`)
  }
  projectDelete(path: any, id: number) {
    return this.http.delete(`${this.baseUrl}/user/${path}/${id}`)
  }
  getPersonalData(id: number) {
    return this.http.get(`${this.baseUrl}/user/PersonalDetails/${this.id}`)
  }
  addNewPersonalData(path: any, data: any, id: number) {
    return this.http.put(`${this.baseUrl}/user/${path}/${id}`, data)
  }
  editProjectData(path: any, id: any, data: any) {
    return this.http.put(`${this.baseUrl}/user/${path}/${id}`, data)
  }
  aboutEditData(path: any, id: any, data: any) {
    return this.http.put(`${this.baseUrl}/user/${path}/${id}`, data)
  }
}
