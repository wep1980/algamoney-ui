import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageComponent } from './message/message.component';
import { TableModule } from 'primeng/table';

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [ MessageComponent],
  exports: [ MessageComponent, TableModule ]
})
export class SharedModule { }
