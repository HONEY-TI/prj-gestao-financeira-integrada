import { Directive, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Directive()
export class MenuStrategy implements OnInit {

  protected router = inject(Router);

  public url: string;
  constructor(url: string) { this.url = url; }

  ngOnInit() {
    this.navigate();
  }

  public navigate() {
    this.router.navigate([this.url]);
  }

}
