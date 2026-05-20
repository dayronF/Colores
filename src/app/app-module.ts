import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app';
import { ChartComponent } from './components/chart/chart';
import { ColorsComponent } from './components/colors/colors';

@NgModule({
  declarations: [
    AppComponent,
    ChartComponent,
    ColorsComponent
  ],
  imports: [
    BrowserModule,
    CommonModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}