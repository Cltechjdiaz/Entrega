import { Component, OnInit } from '@angular/core';
import { DataService } from '@services/data.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {

  type : string = localStorage.getItem('type') || '1';

  constructor(private dataService: DataService) { }
  ngOnInit() {
    this.dataService.setDato('0');
    this.dataService.dato$.subscribe(valor => {
      this.type = valor === '' ? this.type : valor;
    });
  }

}
