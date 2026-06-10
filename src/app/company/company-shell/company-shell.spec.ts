import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyShell } from './company-shell';

describe('CompanyShell', () => {
  let component: CompanyShell;
  let fixture: ComponentFixture<CompanyShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyShell],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
