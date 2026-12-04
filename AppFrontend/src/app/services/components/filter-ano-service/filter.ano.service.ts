import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilterAnoService {
  private _dataAno: BehaviorSubject<string>;

  constructor() {
    const storedYear = localStorage.getItem('selectedYear');
    const initialYear = (storedYear || String(new Date().getFullYear())).substring(0, 4);
    this._dataAno = new BehaviorSubject<string>(initialYear);
  }

  get dataAno$() {
    return this._dataAno.asObservable();
  }

  get dataAno(): string {
    return this._dataAno.getValue();
  }

  set dataAno(value: string) {
    this._dataAno.next(value);
    localStorage.setItem('selectedYear', value);
  }
}
