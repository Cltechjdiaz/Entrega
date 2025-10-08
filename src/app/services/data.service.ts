import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
 private datoSubject = new BehaviorSubject<string>('');
  dato$ = this.datoSubject.asObservable();
  type$ = this.datoSubject.asObservable();

  setDato(valor: string) {
    this.datoSubject.next(valor);
  }

  getDato(): string {
    return this.datoSubject.value;
  }
  seType(valor: string) {
    if (!valor) {
      valor = '1';
    }else{
      this.datoSubject.next(valor);
    }    
  }

  getType(): string {    
    return this.datoSubject.value;
  }
}
