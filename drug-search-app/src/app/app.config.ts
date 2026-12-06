import { ApplicationConfig, provideBrowserGlobalErrorListeners, Type } from '@angular/core';
import { RX_SERVICE, PrescriptionService } from './prescription';
import { PrescriptionRepository } from './features/pharmacys/services/continent-repository';
import { HttpPrescriptionRepository } from './http-prescription.repository';
import { PHARMACY_SERVICE, PharmacyServices } from './features/pharmacys/services/pharmacy-services';
import { HybridPharmacyServices } from './features/pharmacys/services/hybrid-pharmacy-services';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';
import { logInterceptor } from './log.interceptor';
import { withInterceptors } from '@angular/common/http';
import { loadingInterceptor } from './core/interceptors/loading-interceptor';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { DrugRepository } from './features/drug-entry/application/ports/drug-repository';
import { HttpDrugRepository } from './features/drug-entry/infrastructure/http-drug.repository';
import { HttpPharmacyRepository } from './features/pharmacys/application/ports/http-pharmacy.repository';
import { PharmacyRepository } from './features/pharmacys/services/pharmacy-repository';
import { HttpDocurackRepository } from './features/pharmacys/application/ports/http-docurack.repository';
import { DocutrackRepository } from './features/pharmacys/services/docutrack-repository';
import { HttpLtcRepository } from './features/pharmacys/application/ports/http-ltc.repository';
import { LtcRepository } from './features/pharmacys/services/ltc-repository';
import { PharmacyDrugRepository } from './features/pharmacys/services/drug-repository';
import { HttpPharmacyDrugRepository } from './features/pharmacys/application/ports/http-drug.repository';
import { ContinentRepository } from './features/pharmacys/services/continent-repository';
import { HttpContinentRepository } from './features/pharmacys/application/ports/http-continent.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient( withInterceptors([logInterceptor, loadingInterceptor]) ),
    { provide: DrugRepository, useClass: HttpDrugRepository },
    { provide: PharmacyRepository, useClass: HttpPharmacyRepository},
    { provide: DocutrackRepository, useClass: HttpDocurackRepository },
    { provide: LtcRepository, useClass: HttpLtcRepository },
    { provide: PharmacyDrugRepository, useClass: HttpPharmacyDrugRepository },
    { provide: ContinentRepository, useClass: HttpContinentRepository },
    { provide: PrescriptionRepository, useClass: HttpPrescriptionRepository },
      provideRouter(routes,
        withComponentInputBinding(),
        withRouterConfig({
          paramsInheritanceStrategy: 'always'
        })
      ),
      { provide: PHARMACY_SERVICE, useClass: PharmacyServices },
      { provide: RX_SERVICE, useClass: PrescriptionService },
  ]
};
