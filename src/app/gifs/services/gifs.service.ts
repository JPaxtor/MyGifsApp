import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Gif, SearchResponse } from '../models/gifs.model';

@Injectable({
  providedIn: 'root'
})


export class GifsService {
  public gifList: Gif[] = [];

  private _tagsHistory: string[] = [];
  private apiKey: string = '9UQVvG6let3qSVeusmPU17xmQAl8fZls';
  private serviceUrl: string = 'https://api.giphy.com/v1/gifs'

  constructor(private http: HttpClient) {
    this.loadLocalStorage();
    console.log('Gifs are ready');
  }


  get tagHistory() {
    return [...this._tagsHistory]
  }

  /*  Mi local Storage
    Recibe el valor de LocalStorage y llena el array _tagsHistory
    getGifStorage(){
      const valueStorage = localStorage.getItem('Gif')
      if(valueStorage){
        this._tagsHistory = JSON.parse(valueStorage)
        this.searchTag(this._tagsHistory[0])
      }
    }*/

  searchTag(tag: string): void {
    if (tag.length === 0) return
    this.organizeHistory(tag)


    /*
        FORMA LOCAL STORAGE HANSS
    
        Mi localStorage
        {
          
        //Manda el valor a LocalStorage
        localStorage.setItem('Gif',JSON.stringify(this._tagsHistory))
        }
    
        una forma mas de hacer un consumo de api
        /*
        const resp = await fetch('https://api.giphy.com/v1/gifs/trending?api_key=9UQVvG6let3qSVeusmPU17xmQAl8fZls&q=warcraft&limit=10')
        const data = await resp.json();
        console.log(data)*/
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('q', tag)
      .set('limit', 50)


    this.http
      .get<SearchResponse>(`${this.serviceUrl}/search`, { params })
      .subscribe(
        (resp) => {
          this.gifList = resp.data
        }
      );
  }
  private organizeHistory(tag: string): void {
    tag = tag.toLowerCase();

    if (this._tagsHistory.includes(tag)) {
      this._tagsHistory = this._tagsHistory.filter((oldTag) => oldTag != tag)
    }

    this._tagsHistory.unshift(tag);
    this._tagsHistory.slice(0, 10);
    this.saveLocalStorage()
  }

  private saveLocalStorage(): void {
    localStorage.setItem('history', JSON.stringify(this._tagsHistory))
  }

  private loadLocalStorage(): void {
    // if(localStorage.getItem('history')?.length === 0) return
    if (!localStorage.getItem('history')) return

    this._tagsHistory = JSON.parse(localStorage.getItem('history')!)
    if (this._tagsHistory.length === 0) return

    this.searchTag(this._tagsHistory[0])
  }
}
