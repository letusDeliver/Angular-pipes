import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AdminComponent } from './admin/admin.component';
import { StudentService } from './Services/student.service';
import { LowerCase2Pipe } from './Custom-pipes/lower-case.pipe';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from './Custom-pipes/filter.pipe';

@NgModule({
  declarations: [
    AppComponent,
    AdminComponent,
    LowerCase2Pipe,
    FilterPipe
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [StudentService],
  bootstrap: [AppComponent]
})
export class AppModule { }
