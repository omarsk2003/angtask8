import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Orderconfirmation } from './orderconfirmation';

describe('Orderconfirmation', () => {
  let component: Orderconfirmation;
  let fixture: ComponentFixture<Orderconfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Orderconfirmation],
    }).compileComponents();

    fixture = TestBed.createComponent(Orderconfirmation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
