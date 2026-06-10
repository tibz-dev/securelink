import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficerMessages } from './officer-messages';

describe('OfficerMessages', () => {
  let component: OfficerMessages;
  let fixture: ComponentFixture<OfficerMessages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficerMessages],
    }).compileComponents();

    fixture = TestBed.createComponent(OfficerMessages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
