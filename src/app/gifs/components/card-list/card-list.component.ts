import { Component, Input} from '@angular/core';
import { Gif } from '../../models/gifs.model';

@Component({
  selector: 'gifs-card-list',
  template: `
  <div class="row">
    <gifs-card class="col-md-3 col-sm-6" [gif]="gif" *ngFor="let gif of gifs" />
  </div>    
  `,
  styles: ``
})
export class CardListComponent {
  @Input()
  public gifs: Gif[] = []
}
