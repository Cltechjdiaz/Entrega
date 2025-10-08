import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TokenService } from '@services/token.service';
import {
  faBell,
  faInfoCircle,
  faClose,
  faAngleDown
} from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '@services/auth.service';
import { DataService } from '@services/data.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  faBell = faBell;
  faInfoCircle = faInfoCircle;
  faClose = faClose;
  faAngleDown = faAngleDown;

  isOpenOverlayAvatar = false;
  isOpenOverlayBoards = false;

  user$ = this.authService.user$;
  type = localStorage.getItem('type') || '1';

  constructor(
    private authService: AuthService,
    private router: Router,
    private tokenService: TokenService,
    private dataService: DataService) {
  }

  logout() {
    this.dataService.setDato('0');
    this.dataService.seType('1');
    localStorage.setItem('type', '1'); 
    this.authService.logout();
    this.router.navigate(['/login']);
  }
  gettype() {
    return this.type;
  }
  isvalidToken() {
    console.log(this.tokenService.isValidToken());
  }

  viewpage(page: number) {   
    this.dataService.setDato(page.toString());
    if (page !== 0) {
      this.router.navigate(['/app']);
    }

  }

}
