

import type { Observable } from 'rxjs';
import { Drug } from '../../../pharmacys/domain/drug';
export abstract class DrugRepository {
  abstract loadAll(): Promise<readonly Drug[]>;
  abstract loadById(id: string): Observable<Drug | null>;
}
