import { AfterViewInit, Component, computed, effect, inject, signal, ViewChild, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { ChildCounter } from './features/pharmacys/child-counter/child-counter';
import { MyCounterService } from './features/services/my-counter';
import { interval, map } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AuthState } from './auth-state';
import { FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {ReactiveFormsModule} from '@angular/forms';
import { ContinentSearch } from './continent-search/continent-search'; 
import { Druglisting } from './druglisting/druglisting';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  encapsulation: ViewEncapsulation.None,
  imports: [ChildCounter, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, ContinentSearch, Druglisting],
  providers: [MyCounterService]
})
export class HomeComponent implements AfterViewInit{
  drugId  =  new FormControl<number>(3, { nonNullable: true });
  newCounter:number = 0;
  readonly authState = inject(AuthState);
  demoCounter = signal(0);

  // Observable to Signal
  seconds$ = interval(1000).pipe(map(tick => tick + 1));
  seconds = toSignal(this.seconds$, { initialValue: 0 });
  
  // Signal to Observable
  countObservable = signal(0);
  countObservable$ = toObservable(this.countObservable);

  ngOnInit(): void {
    this.drugId.setValue(Number(this.route.snapshot.queryParamMap.get('drugId')));
  
  }
  @ViewChild(ChildCounter)
  private childCounter!: ChildCounter;
  inc(){this.childCounter.increment()}
  dec(){this.childCounter.decrement()}
  counter() {
    return 0;
  }
  incDemo(){
        this.demoCounter.update(value => value + 1);
  }
  counterService: MyCounterService = inject(MyCounterService);
  router: Router = inject(Router);
  route: ActivatedRoute = inject(ActivatedRoute);

  navigateToView() {
    // Implement your navigation logic here
    console.log('Navigating to view...');
    if (!this.drugId.value) {
      console.error('Drug ID is not set');
      return;
    }
    this.router.navigate(['/entry', this.drugId.value]);
  }
  constructor() {
    this.demoCounter.set(1);
    effect(() => console.log(this.demoCounter()));
    this.counterService.counter$.subscribe(counter => {
      this.newCounter  = counter;
    }); 
  }
  incNew(){
    this.counterService.increment(this.newCounter);
  }
  decNew(){
    this.counterService.decrement(this.newCounter);
  }
   // signal are reactive state variables in Angular that can be used to track and react to changes in their values.
  // They are similar to observables but are simpler to use for local component state.  
  protected readonly titleSignal = signal('I am the initial title');
  firstname = signal('John');
  lastname = signal('Doe');
  tips = signal('This is a tooltip message');
  fullName = computed(() => `${this.firstname()} ${this.lastname()}`);
  canShow = signal(true);
  changeTitle() {
    this.titleSignal.set('The title has been changed');
  }
  toggleTooltip() {
    this.canShow.set(!this.canShow());
  }
   ngAfterViewInit() {
      setTimeout(() => this.counter = () => this.childCounter.childCounter(), 0)
   }
}
