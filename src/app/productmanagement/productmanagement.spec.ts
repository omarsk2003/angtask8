import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Productmanagement } from './productmanagement';

describe('Productmanagement', () => {
  let component: Productmanagement;
  let fixture: ComponentFixture<Productmanagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Productmanagement],
    }).compileComponents();

    fixture = TestBed.createComponent(Productmanagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
