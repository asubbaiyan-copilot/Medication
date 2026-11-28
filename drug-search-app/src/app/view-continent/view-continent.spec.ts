import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { PharmacyServices } from '../features/pharmacys/services/pharmacy-services';
import { ViewContinent } from './view-continent';

describe('ViewContinent', () => {
  let component: ViewContinent;
  let fixture: ComponentFixture<ViewContinent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewContinent],
      providers: [
        {
          provide: PharmacyServices,
          useValue: {
            continents: signal([
              { id: 'asia', name: 'Asia', countries: [{ id: 'IN', name: 'India' }] },
              { id: 'antarctica', name: 'Antarctica', countries: [] },
            ]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewContinent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a card per continent with its country count', () => {
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-card');
    expect(cards.length).toBe(2);
    expect(cards[0].textContent).toContain('1 country');
    expect(cards[1].textContent).toContain('0 countries');
  });
});
