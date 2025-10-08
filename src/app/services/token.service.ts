import { Injectable } from '@angular/core';
import { getCookie, setCookie, removeCookie } from 'typescript-cookie';
import { jwtDecode, JwtPayload } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  constructor() { }

  saveToken(token: string) {
    localStorage.setItem('token', token);
   // setCookie('token-trello', token, { expires: 7, path: '/' });
  }

  getToken() {
    const token = localStorage.getItem('token');
   // const token = getCookie('token-trello');
    return token;
  }

  removeToken() {//
    //removeCookie('token-trello', { path: '/' });
    localStorage.removeItem('token');
  }

  isValidToken() {
    const token = this.getToken();
    if (!token) {
      return false;
    }
    const decodedToken = jwtDecode<JwtPayload>(token);
    if (decodedToken && decodedToken?.exp) {
      const tokenDate = new Date(0);
      tokenDate.setUTCSeconds(decodedToken.exp);
      const today = new Date();
      return (tokenDate.getTime() > today.getTime());
    }
    return false;
  }

}


