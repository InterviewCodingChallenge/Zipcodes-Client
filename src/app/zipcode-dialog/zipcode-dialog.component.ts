import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { Zipcoderange } from '../models/zipcoderange';
import { RepositoryService } from '../services/repository.service';
import { Subscription } from 'rxjs';
import { environment } from '../environments/environment';
import { FormsModule } from '@angular/forms';

interface DropDownOptions {
    value: String;
    viewValue: String;
}

@Component({
  selector: 'app-zipcode-dialog',
  imports: [CommonModule, FormsModule, MatSelectModule, MatFormFieldModule],
  templateUrl: './zipcode-dialog.component.html',
  styleUrl: './zipcode-dialog.component.css'
})

export class ZipcodeDialogComponent implements OnInit{

  repositorySubscription: Subscription = new Subscription();

  serviceHost = environment.reactorServiceHost;

  selectedValue: string = 'Select a Restriction Code'; // Initial selected value

  restrictionCodes: Array<String> = Array<String>();

  options: DropDownOptions[] = [];
  zipcodesStatus: string = '';

  constructor(
    private service: RepositoryService,
    public dialogRef: MatDialogRef<ZipcodeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public zipcoderange: Zipcoderange
  ) { }


  saveDialog(zipcoderange: Zipcoderange): void {
    console.log('Saving Zipcoderange:', zipcoderange);
    this.dialogRef.close(zipcoderange);
  }

  cancelDialog(): void {
    this.dialogRef.close(null);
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

}
