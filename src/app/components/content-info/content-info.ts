import { Component, Input } from '@angular/core';

/**
 * COMPONENT TO BE PROJECTED: ContentInfo
 * 
 * This component will be passed into ProductDisplay's <ng-content>.
 * It will trigger ngAfterContentInit inside ProductDisplay.
 */
@Component({
  selector: 'app-content-info',
  standalone: true,
  imports: [],
  templateUrl: './content-info.html',
  styleUrl: './content-info.css',
})
export class ContentInfo {
  @Input() info: string = '';
}
