import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductDisplay } from '../product-display/product-display';
import { ContentInfo } from '../content-info/content-info';

/**
 * PARENT COMPONENT: Dashboard
 * 
 * This component acts as the 'Control Center'. 
 * It manages the state that will be passed down to the child component via @Input.
 * It also demonstrates how 'ngOnDestroy' is triggered in the child when the child is removed from the DOM.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ProductDisplay, ContentInfo],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  // Signals for state management (Reactive state in Angular)
  productName = signal('Ultra Slim Smartphone');
  productPrice = signal(999);
  showProduct = signal(true);
  
  // Method to trigger ngOnChanges in the child
  updatePrice() {
    this.productPrice.update(p => p + 50);
    console.log('%c Parent: Updated price to ' + this.productPrice(), 'color: blue; font-weight: bold;');
  }

  // Method to trigger ngOnChanges in the child
  updateName() {
    this.productName.set('Smartphone Pro Max ' + Math.floor(Math.random() * 100));
    console.log('%c Parent: Updated name to ' + this.productName(), 'color: blue; font-weight: bold;');
  }

  // Method to trigger ngOnDestroy in the child
  toggleProduct() {
    this.showProduct.update(s => !s);
    console.log('%c Parent: Toggled child visibility to ' + this.showProduct(), 'color: blue; font-weight: bold;');
  }
}
