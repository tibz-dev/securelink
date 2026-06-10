import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyJobs } from './company-jobs';

describe('CompanyJobs', () => {
  let component: CompanyJobs;
  let fixture: ComponentFixture<CompanyJobs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyJobs],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyJobs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
