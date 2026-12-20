import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StateLearn } from './state-learn';

describe('StateLearn', () => {
  let component: StateLearn;
  let fixture: ComponentFixture<StateLearn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StateLearn],
    }).compileComponents();

    fixture = TestBed.createComponent(StateLearn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
