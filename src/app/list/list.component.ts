import { Component } from '@angular/core';
import { environment } from '../environments/environment';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { RepositoryService } from '../services/repository.service';
import { Zipcoderange } from '../models/zipcoderange';
import { ZipcodeDialogComponent } from '../zipcode-dialog/zipcode-dialog.component';

@Component({
  selector: 'app-list',
  imports: [MatDialogModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatTableModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {


  repositorySubscription: Subscription = new Subscription();

  serviceHost = environment.reactorServiceHost;

  zipcodes: Array<Zipcoderange> = Array<Zipcoderange>();

  zipcodesStatus = '';

  displayedColumns = ['restrictionCode', 'lowZipcode', 'highZipcode', 'actions'];

  constructor(private service: RepositoryService, public dialog: MatDialog) { }

  showZipcoderangeCreateDialog() {
    const dialogRef = this.dialog.open(ZipcodeDialogComponent, {
      data: new Zipcoderange("",0,0,0),
      width: '550px',
      height: '400px'
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result) {
        console.log('Dialog result:', result.restrictionCode, result.lowZipCode, result.highZipCode);
        this.postZipcoderange(result);
      } else {
        console.log('Dialog was cancelled');
      }
    });
  }

  showZipcoderangeDeleteDialog() {
    const dialogRef = this.dialog.open(ZipcodeDialogComponent, {
      data: new Zipcoderange("",0,0,0),
      width: '550px',
      height: '400px'
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result) {
        console.log('Dialog result:', result.restrictionCode, result.lowZipCode, result.highZipCode);
        this.deleteZipcoderange(result);
      } else {
        console.log('Dialog was cancelled');
      }
    });
}

  deleteZipcoderange(zipcoderange: Zipcoderange) {
    this.repositorySubscription = 
      this.service.deleteByParam(this.serviceHost, zipcoderange.restrictionCode, zipcoderange.lowZipCode, zipcoderange.highZipCode)
    .subscribe(
      (zipcodes: Zipcoderange[]) => {
        console.log('Retrieved zip codes: ' + JSON.stringify(zipcodes));
        this.getZipcoderanges();
      },
      (error: any) => {
        this.zipcodesStatus = 'error';
        console.log(error);
      }
    );
  }

    deleteZipcodeId(zipcoderange: Zipcoderange) {
    this.repositorySubscription = this.service.deleteById(this.serviceHost + "/" + String(zipcoderange.id))
    .subscribe(
      (zipcodes: Zipcoderange[]) => {
        console.log('Retrieved zip codes: ' + JSON.stringify(zipcodes));
        this.getZipcoderanges();
      },
      error => {
        this.zipcodesStatus = 'error';
        console.log(error);
      }
    );
  }

  getZipcoderanges() {
    this.repositorySubscription = this.service.getJsonObjects(this.serviceHost)
    .subscribe(
      (zipcodes: Zipcoderange[]) => {
        this.zipcodes = zipcodes;
        console.log('Retrieved zip codes: ' + JSON.stringify(zipcodes));
      },
      error => {
        this.zipcodesStatus = 'error';
        console.log(error);
      }
    );
  }

  postZipcoderange(zipcoderange: Zipcoderange) {
    this.repositorySubscription = this.service.postJsonObject(this.serviceHost, JSON.stringify(zipcoderange))
    .subscribe(
      (newZipcoderange: Zipcoderange) => {
        console.log('Created zipcoderange:', newZipcoderange);
        this.getZipcoderanges();
      },
      error => {
        this.zipcodesStatus = 'error';
        console.log(error);
      }
    );
  }

  ngOnInit() {
    this.getZipcoderanges();
  }

  ngOnDestroy() {
    this.repositorySubscription.unsubscribe();
  }


}
