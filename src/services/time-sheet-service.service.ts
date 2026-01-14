// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// export interface FileData {
//   id: number;
//   fileName: string;
// }
// @Injectable({
//   providedIn: 'root'
// })
// export class TimeSheetServiceService {
//   private apiUrl = 'https://192.168.1.225:7198/api/TimeSheet';
//   constructor(private http: HttpClient) { }

//   uploadFile(fileContent: any, id: number, fileName: string): Observable<any> {
//     const payload = { fileContent, id, fileName };
//     return this.http.post(`${this.apiUrl}/upload`, payload);
//   }

//   downloadFile(id: number): Observable<Blob> {
//     return this.http.get(`${this.apiUrl}/download/${id}`, { responseType: 'blob' });
//   }

//   getFiles(id:number): any {
//     return this.http.get(`${this.apiUrl}/get_data/${id}`);
//   }


// }
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TimeSheetServiceService {
  private apiUrl = 'http://192.168.1.111:7300/api/TimeSheet';

  constructor(private http: HttpClient) { }

  uploadFile(fileContent: string, id: number, fileName: string): Observable<any> {
    const payload = { fileContent, id, fileName };
    return this.http.post(`${this.apiUrl}/upload`, payload);
  }

  downloadFile(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/download/${id}`);
  }

  getFiles(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_data/${id}`);
  }
}
