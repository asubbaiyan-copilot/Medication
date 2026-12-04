import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { ViewContinent } from './view-continent';

describe('ViewContinent', () => {
  let fixture: ComponentFixture<ViewContinent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewContinent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: {
                continents: [
                  { id: 'asia', name: 'Asia', countries: [{ id: 'IN', name: 'India' }] },
                  { id: 'antarctica', name: 'Antarctica', countries: [] },
                ],
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewContinent);
    await fixture.whenStable();
  });

  it('renders a card per continent with its country count', () => {
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-card');
    expect(cards.length).toBe(2);
    expect(cards[0].textContent).toContain('1 country');
    expect(cards[1].textContent).toContain('0 countries');
  });

  it('links each continent name to its child route', () => {
    const link = (fixture.nativeElement as HTMLElement).querySelector('mat-card a');
    expect(link?.getAttribute('href')).toBe('/continents/asia');
  });

  it('filters continents from the shared filteredContinents signal', async () => {
    fixture.componentInstance.searchControl.setValue('ant');
    await fixture.whenStable();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-card');
    expect(cards.length).toBe(1);
    expect(cards[0].textContent).toContain('Antarctica');
  });

  it('uses the RxJS search when it is the latest input changed', async () => {
    fixture.componentInstance.searchControl.setValue('asia');
    fixture.componentInstance.activeSearch.set('signal');
    fixture.componentInstance.searchControlRxJs.setValue('ant');
    fixture.componentInstance.activeSearch.set('rxjs');
    fixture.detectChanges();
    await fixture.whenStable();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-card');
    expect(cards.length).toBe(1);
    expect(cards[0].textContent).toContain('Antarctica');
  });
});
