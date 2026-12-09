import { Drug } from '../domain/drug';
import { Observable } from 'rxjs';  
export abstract class PharmacyDrugRepository {
  abstract loadAll(): Promise<readonly Drug[]>;
  abstract getDrugs(id: string): Observable<Drug>;
  abstract getAllDrugs(): Observable<Drug[]>;
}
