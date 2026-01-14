import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileAddDialogComponent } from './profile-add-dialog.component';

describe('ProfileAddDialogComponent', () => {
  let component: ProfileAddDialogComponent;
  let fixture: ComponentFixture<ProfileAddDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProfileAddDialogComponent]
    });
    fixture = TestBed.createComponent(ProfileAddDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
