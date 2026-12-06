
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PageNotFoundComponent } from './page-not-found.component';
import { FooterComponent } from '../footer/footer.component';

@NgModule({
  imports: [
    CommonModule,
    PageNotFoundComponent,
    FooterComponent,
  ],
  exports: [PageNotFoundComponent],
})
export class PageNotFoundModule {}
