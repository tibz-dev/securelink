import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficerJobs } from './officer-jobs';

describe('OfficerJobs', () => {
  let component: OfficerJobs;
  let fixture: ComponentFixture<OfficerJobs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficerJobs],
    }).compileComponents();

    fixture = TestBed.createComponent(OfficerJobs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
