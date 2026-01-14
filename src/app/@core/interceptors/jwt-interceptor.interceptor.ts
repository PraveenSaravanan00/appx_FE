import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class JwtInterceptorInterceptor implements HttpInterceptor {
  loginFlag!: boolean;
  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let tokenData: string = JSON.parse((localStorage.getItem("token") || "{}"))
    this.loginFlag=JSON.parse(localStorage.getItem("loginFlag") || "[]")
    if(this.loginFlag){
      let jwttoken = request.clone({
        setHeaders: {
          Authorization: `Bearer ${tokenData}`
        }
      })
      return next.handle(jwttoken)
    }
    else{
      return next.handle(request)
    }
  }
}
