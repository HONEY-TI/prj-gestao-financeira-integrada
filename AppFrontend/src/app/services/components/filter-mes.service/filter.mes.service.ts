import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilterMesService {
  private _selectMonth: BehaviorSubject<number>;
  private _selectMonthExt: string;
  private _dayJs: Date;

  constructor() {
    const storedMonth = sessionStorage.getItem('selectedMonth');
    const initialMonth = storedMonth ? Number(storedMonth) : new Date().getMonth() + 1;

    this._selectMonth = new BehaviorSubject<number>(initialMonth);
    this._selectMonthExt = new Date(new Date().getFullYear(), initialMonth - 1, 1).toLocaleString('pt-BR', { month: 'long' });
    this._dayJs = new Date(new Date().getFullYear(), initialMonth - 1, 1);
  }

  get selectMonth$() {
    return this._selectMonth.asObservable();
  }

  get selectMonth(): number {
    return this._selectMonth.getValue();
  }

  set selectMonth(value: number) {
    this._selectMonth.next(value);
    this._selectMonthExt = new Date(new Date().getFullYear(), value - 1, 1).toLocaleString('pt-BR', { month: 'long' });
    this._dayJs = new Date(new Date().getFullYear(), value - 1, 1);

    sessionStorage.setItem('selectedMonth', value.toString());
  }

  get selectMonthExt(): string {
    return this._selectMonthExt;
  }

  get dayJs(): Date {
    return this._dayJs;
  }
}