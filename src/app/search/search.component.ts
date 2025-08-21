import { Component, OnInit, OnDestroy, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { environment } from '../environments/environment';
import { RepositoryService } from '../services/repository.service';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { Zipcoderange } from '../models/zipcoderange';

interface DropDownOptions {
    value: String;
    viewValue: String;
}

@Component({
  selector: 'app-search',
  imports: [CommonModule, FormsModule, MatTableModule, MatSelectModule, MatFormFieldModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit, OnDestroy{

  repositorySubscription: Subscription = new Subscription();

  serviceHost = environment.reactorServiceHost;

  zipcode: string = '';

  selectedValue: string = '';

  zipcodes: Array<Zipcoderange> = Array<Zipcoderange>();

  restrictionCodes: Array<String> = Array<String>();

  options: DropDownOptions[] = [];

  zipcodesStatus: string = '';

  constructor(private service: RepositoryService) { }

searchZipCodes() {

    this.zipcodesStatus = '';

    this.repositorySubscription = this.service.getJsonObjectsParams(this.serviceHost, this.selectedValue, Number(this.zipcode))
    .subscribe(
      (zipcodes: Zipcoderange[]) => {
        this.zipcodes = zipcodes;
        this.zipcodesStatus = 'complete';
        console.log('Retrieved zip codes: ' + JSON.stringify(zipcodes));
      },
      error => {
        this.zipcodesStatus = 'error';
        console.log(error);
      }
    );
}

cancelDialog() {
throw new Error('Method not implemented.');
}

ngOnInit(): void {
      this.repositorySubscription = this.service.getJsonObjects(this.serviceHost+'/restrictionCodes')
      .subscribe(
        (restrictionCodes: Array<String>) => {
          this.restrictionCodes = restrictionCodes;
          console.log('Retrieved restriction codes:', restrictionCodes);
                this.restrictionCodes.forEach((code: String) => {
        console.log('Adding restriction code:', code);
        // Create a new option object for each restriction code
        this.options.push({ value: code, viewValue: code });
      });
        },
        (error: any) => {
          this.zipcodesStatus = 'error';
          console.log(error);
        }
      );
  }

  ngOnDestroy(): void {
    this.repositorySubscription.unsubscribe();
  }

}
