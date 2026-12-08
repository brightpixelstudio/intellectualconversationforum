import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SparksPage } from './sparks';

describe('Sparks', () => {
  let component: SparksPage;
  let fixture: ComponentFixture<SparksPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SparksPage],
    }).compileComponents();

    fixture = TestBed.createComponent(SparksPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
