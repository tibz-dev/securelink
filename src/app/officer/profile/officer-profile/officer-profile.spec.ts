import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficerProfile } from './officer-profile';

describe('OfficerProfile', () => {
  let component: OfficerProfile;
  let fixture: ComponentFixture<OfficerProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficerProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(OfficerProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
