import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyMessages } from './company-messages';

describe('CompanyMessages', () => {
  let component: CompanyMessages;
  let fixture: ComponentFixture<CompanyMessages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyMessages],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyMessages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
