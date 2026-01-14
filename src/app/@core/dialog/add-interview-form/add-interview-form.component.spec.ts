import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddInterviewFormComponent } from './add-interview-form.component';

describe('AddInterviewFormComponent', () => {
  let component: AddInterviewFormComponent;
  let fixture: ComponentFixture<AddInterviewFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddInterviewFormComponent]
    });
    fixture = TestBed.createComponent(AddInterviewFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
