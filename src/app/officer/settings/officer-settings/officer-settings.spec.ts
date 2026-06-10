import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficerSettings } from './officer-settings';

describe('OfficerSettings', () => {
  let component: OfficerSettings;
  let fixture: ComponentFixture<OfficerSettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficerSettings],
    }).compileComponents();

    fixture = TestBed.createComponent(OfficerSettings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
