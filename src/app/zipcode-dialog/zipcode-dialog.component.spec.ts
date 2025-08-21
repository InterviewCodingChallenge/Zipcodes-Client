import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZipcodeDialogComponent } from './zipcode-dialog.component';

describe('ZipcodeDialogComponent', () => {
  let component: ZipcodeDialogComponent;
  let fixture: ComponentFixture<ZipcodeDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZipcodeDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZipcodeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
