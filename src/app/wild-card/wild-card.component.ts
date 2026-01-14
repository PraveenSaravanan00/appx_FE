import { Component } from '@angular/core';
import { Router, NavigationEnd, NavigationStart } from '@angular/router';
import { filter, pairwise } from 'rxjs/operators';

@Component({
  selector: 'app-wild-card',
  templateUrl: './wild-card.component.html',
  styleUrls: ['./wild-card.component.scss']
})
export class WildCardComponent {
  logInStatus: boolean = true
  constructor(private routeRef: Router) { }
  backHome() {
    const loginSOurce: boolean = JSON.parse(localStorage.getItem('loginStatus') || '[]');
    this.logInStatus = loginSOurce

    if (this.logInStatus) {
      localStorage.setItem("RoutingStatus", JSON.stringify(true))
      this.routeRef.navigate(['user'])
    }
    else {
      this.routeRef.navigate([''])
    }
  }
}
