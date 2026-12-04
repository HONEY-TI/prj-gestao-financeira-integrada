import { Directive, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Directive()
export class MenuStrategy implements OnInit {
  
  protected router = inject(Router);

  constructor(public url: string)  { 
    this.navigate();
  }

  ngOnInit() {
    this.navigate();
  }
  
  public navigate() {
    this.router.navigate([this.url]);
  }
}