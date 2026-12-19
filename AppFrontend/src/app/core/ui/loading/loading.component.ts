import { Component } from '@angular/core';

@Component({
  selector: 'app-loading',
  template: `<div class="spinner-border text-primary position-absolute top-50 start-50" role="status"></div>`,
  standalone: false
})
export class LoadingComponent { }