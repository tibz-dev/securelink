import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficerShell } from './officer-shell';

describe('OfficerShell', () => {
  let component: OfficerShell;
  let fixture: ComponentFixture<OfficerShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficerShell],
    }).compileComponents();

    fixture = TestBed.createComponent(OfficerShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
