import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { ViewCountries } from './view-countries';

describe('ViewCountries', () => {
  let fixture: ComponentFixture<ViewCountries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewCountries],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            parent: { snapshot: { data: { continents: [{ id: 'asia', name: 'Asia', countries: [] }] } } },
            paramMap: of(convertToParamMap({ continentId: 'asia' })),
            data: of({ countries: [{ id: 'IN', name: 'India' }, { id: 'JP', name: 'Japan' }] }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewCountries);
    await fixture.whenStable();
  });

  it('shows the continent name and its countries', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Asia');
    expect(text).toContain('India');
    expect(text).toContain('Japan');
  });
});
