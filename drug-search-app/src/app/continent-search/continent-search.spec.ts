import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContinentSearch } from './continent-search';

describe('ContinentSearch', () => {
  let component: ContinentSearch;
  let fixture: ComponentFixture<ContinentSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContinentSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(ContinentSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
