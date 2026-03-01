import { 
  Component, 
  Input, 
  OnInit, 
  OnChanges, 
  DoCheck, 
  AfterContentInit, 
  AfterContentChecked, 
  AfterViewInit, 
  AfterViewChecked, 
  OnDestroy, 
  SimpleChanges,
  ContentChild,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentInfo } from '../content-info/content-info';

/**
 * CHILD COMPONENT: ProductDisplay
 * 
 * This component implements all lifecycle hooks.
 * Open the browser's Developer Console to see the sequence and triggers.
 */
@Component({
  selector: 'app-product-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-display.html',
  styleUrl: './product-display.css',
})
export class ProductDisplay implements 
  OnChanges, 
  OnInit, 
  DoCheck, 
  AfterContentInit, 
  AfterContentChecked, 
  AfterViewInit, 
  AfterViewChecked, 
  OnDestroy {

  @Input() name: string = '';
  @Input() price: number = 0;

  // Accessing content projected from the parent via <ng-content>
  @ContentChild(ContentInfo) contentChildComponent!: ContentInfo;

  // Accessing an element within this component's own template
  @ViewChild('priceTag') priceTagElement!: ElementRef;

  constructor() {
    console.log('%c 1. constructor: Called first, before any hooks. Component is being instantiated.', 'color: gray;');
  }

  /**
   * Called before ngOnInit() and whenever one or more data-bound input properties change.
   * @param changes Object of current and previous property values.
   */
  ngOnChanges(changes: SimpleChanges): void {
    console.log('%c 2. ngOnChanges: Called when @Input properties change.', 'color: orange;');
    console.log('   Changes:', changes);
  }

  /**
   * Called once, after the first ngOnChanges().
   * Component is initialized, but projected content or child views are not yet accessible.
   */
  ngOnInit(): void {
    console.log('%c 3. ngOnInit: Component is initialized. Best place for HTTP calls or initialization.', 'color: green;');
  }

  /**
   * Called during every change detection run, immediately after ngOnChanges() and ngOnInit().
   * Use it for custom change detection that Angular doesn't catch.
   */
  ngDoCheck(): void {
    console.log('%c 4. ngDoCheck: Angular is checking for changes. This runs very frequently!', 'color: purple;');
  }

  /**
   * Called once after Angular has fully initialized all content of a directive/component.
   * (e.g. after the content projected with <ng-content> is ready).
   */
  ngAfterContentInit(): void {
    console.log('%c 5. ngAfterContentInit: Projected content (<ng-content>) is now available.', 'color: teal;');
    console.log('   Accessing @ContentChild:', this.contentChildComponent);
  }

  /**
   * Called after every check of the projected content.
   */
  ngAfterContentChecked(): void {
    console.log('%c 6. ngAfterContentChecked: Finished checking projected content.', 'color: #008080;');
  }

  /**
   * Called once after Angular has fully initialized the component's view and its child views.
   * (e.g. after all child components and DOM elements in THIS component's template are ready).
   */
  ngAfterViewInit(): void {
    console.log('%c 7. ngAfterViewInit: Component template and children are fully initialized.', 'color: blue;');
    console.log('   Accessing @ViewChild element:', this.priceTagElement.nativeElement.innerText);
  }

  /**
   * Called after every check of the component's view and its child views.
   */
  ngAfterViewChecked(): void {
    console.log('%c 8. ngAfterViewChecked: Finished checking the component view.', 'color: #4682b4;');
  }

  /**
   * Called just before Angular destroys the component.
   * Best place for cleanup: Unsubscribe from Observables, detach event listeners, stop timers.
   */
  ngOnDestroy(): void {
    console.log('%c 9. ngOnDestroy: Component is about to be destroyed! Cleaning up...', 'color: red; font-weight: bold;');
    alert('Component is being destroyed. Check the console for the final log!');
  }
}
