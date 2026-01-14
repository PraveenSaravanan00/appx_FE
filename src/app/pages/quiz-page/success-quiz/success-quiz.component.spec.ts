import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessQuizComponent } from './success-quiz.component';

describe('SuccessQuizComponent', () => {
  let component: SuccessQuizComponent;
  let fixture: ComponentFixture<SuccessQuizComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuccessQuizComponent]
    });
    fixture = TestBed.createComponent(SuccessQuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
