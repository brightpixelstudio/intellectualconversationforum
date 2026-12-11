import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberSparks } from './membersparks';

describe('MemberSparks', () => {
  let component: MemberSparks;
  let fixture: ComponentFixture<MemberSparks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemberSparks],
    }).compileComponents();

    fixture = TestBed.createComponent(MemberSparks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
