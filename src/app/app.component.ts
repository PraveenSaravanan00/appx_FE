import { Component } from '@angular/core';
import { LoginService } from 'src/services/login.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'appXUser';
  constructor(public loginRef: LoginService) {

  }

  ngAfterContentChecked() {
    if (this.loginRef.themeColor) {
      document.documentElement.style.setProperty('--theme-color', 'white');
      document.documentElement.style.setProperty('--sidenav-color', '#F5F5F5');
      document.documentElement.style.setProperty('--card-color', '#f5f5f5');
      document.documentElement.style.setProperty('--center-navbar-color', '#FFFFFF');
      document.documentElement.style.setProperty('--text-color', '#212529');
      document.documentElement.style.setProperty('--tab-color', '#FFFFFF');
      document.documentElement.style.setProperty('--dialog-bg-color', '#A6A6A6');
      document.documentElement.style.setProperty('--dialog-bg-color_1', '#FFFFFF');
      document.documentElement.style.setProperty('--new_card-color', '#ffffff');



    } else {
      document.documentElement.style.setProperty('--theme-color', '#1D2A35');
      document.documentElement.style.setProperty('--sidenav-color', '#15202B');
      document.documentElement.style.setProperty('--card-color', '#38444D');
      document.documentElement.style.setProperty('--center-navbar-color', '#282A35');
      document.documentElement.style.setProperty('--text-color', '#FFFFFF');
      document.documentElement.style.setProperty('--tab-color', 'grey');
      document.documentElement.style.setProperty('--dialog-bg-color', '#15202B');
      document.documentElement.style.setProperty('--dialog-bg-color_1', '#15202B');
      document.documentElement.style.setProperty('--new_card-color', '#38444D');



    }
  }

}
