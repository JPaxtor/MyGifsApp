import { Component, ElementRef, ViewChild } from '@angular/core';
import { GifsService } from '../../services/gifs.service';

@Component({
  selector: 'gifs-search-box',
  template: `
  <h5>Buscar:</h5>
  <input
   type="text"
    class="form-control" 
    placeholder="Buscar Gifs" 
    (keyup.enter)="searchTag()"
    #txtTagInput 
    />
    `,
  styles: ``
})
export class SearchBoxComponent {
  @ViewChild('txtTagInput')
  private tagInput!: ElementRef<HTMLInputElement>

  // searchTag(newTag: string):void{
  //  console.log({newTag})
  // }
  constructor(private gifsServide: GifsService){}
  
  searchTag():void{
      const newTag = this.tagInput.nativeElement.value;
      this.gifsServide.searchTag(newTag);
      this.tagInput.nativeElement.value = '';
  }
}
