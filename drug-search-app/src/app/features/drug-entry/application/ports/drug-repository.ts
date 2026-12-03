
import type { Drug } from '../../domain/drug';
import type { Observable } from 'rxjs';
export abstract class DrugRepository {
  abstract loadAll(): Promise<readonly Drug[]>;
  abstract loadById(id: string): Observable<Drug | null>;
}
