import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegularDashboard } from './regular-dashboard';

describe('RegularDashboard', () => {
  let component: RegularDashboard;
  let fixture: ComponentFixture<RegularDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegularDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(RegularDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
