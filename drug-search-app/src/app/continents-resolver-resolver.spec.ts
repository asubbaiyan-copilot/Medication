import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { continentsResolverResolver } from './continents-resolver-resolver';

describe('continentsResolverResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => continentsResolverResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
