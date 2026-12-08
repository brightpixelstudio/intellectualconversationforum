import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sparks } from './sparks';

describe('Sparks', () => {
  let component: Sparks;
  let fixture: ComponentFixture<Sparks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sparks],
    }).compileComponents();

    fixture = TestBed.createComponent(Sparks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
