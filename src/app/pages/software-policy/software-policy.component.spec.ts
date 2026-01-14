import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwarePolicyComponent } from './software-policy.component';

describe('SoftwarePolicyComponent', () => {
  let component: SoftwarePolicyComponent;
  let fixture: ComponentFixture<SoftwarePolicyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SoftwarePolicyComponent]
    });
    fixture = TestBed.createComponent(SoftwarePolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
