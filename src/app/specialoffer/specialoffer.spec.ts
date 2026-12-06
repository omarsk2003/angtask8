import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Specialoffer } from './specialoffer';

describe('Specialoffer', () => {
  let component: Specialoffer;
  let fixture: ComponentFixture<Specialoffer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Specialoffer],
    }).compileComponents();

    fixture = TestBed.createComponent(Specialoffer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
