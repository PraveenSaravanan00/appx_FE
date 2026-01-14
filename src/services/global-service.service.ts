import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalServiceService {

  profileStatusNumber:number=1


  constructor(private http:HttpClient) { }


  getHoliday(){
    return this.http.get('http://192.168.1.111:7300/api/HolidayLists')
  }

  getSoftware(condition:boolean){
    return this.http.get(`http://192.168.1.111:7300/api/Software_list/${condition}`)
  }
}
