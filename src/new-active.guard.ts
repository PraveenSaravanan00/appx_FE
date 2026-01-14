// import { CanActivateFn } from '@angular/router';

// export const newActiveGuard: CanActivateFn = (route, state) => {
//   return true;
// };





import { Injectable } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, CanActivate, NavigationEnd, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class newActivate implements CanActivate {
  status: any

  second: boolean = true

  third: boolean = true


  constructor(private routeRef: Router, private routeRef1: ActivatedRoute) {

    // localStorage.setItem("thirdStatus", JSON.stringify(this.third))
  }

  ngOnInit() {
    const third: boolean = JSON.parse(localStorage.getItem('thirdStatus') || '[]');

    localStorage.setItem("thirdStatus", JSON.stringify(third))
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const third: boolean = JSON.parse(localStorage.getItem('thirdStatus') || '[]');

    this.status = third

    const x: any = []

    if (this.status == x) {
      this.routeRef.navigate(['user'])
      return false
    }
    else if (this.status == false) {
      return false
    }
    else {
      return true
    }
  }
}
