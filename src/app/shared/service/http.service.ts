import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BASE_URL_LOCAL } from '../constants/constants';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  // constructor(private client: HttpClient) { }

  // baseUrl = BASE_URL_LOCAL

  // get(url: string) {
  //   return this.client.get(this.baseUrl + url);
  // }
}
