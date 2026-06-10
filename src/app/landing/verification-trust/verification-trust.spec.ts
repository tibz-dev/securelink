import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationTrust } from './verification-trust';

describe('VerificationTrust', () => {
  let component: VerificationTrust;
  let fixture: ComponentFixture<VerificationTrust>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerificationTrust],
    }).compileComponents();

    fixture = TestBed.createComponent(VerificationTrust);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
