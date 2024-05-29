import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BASE_URL_DEV, BASE_URL_LOCAL, BASE_URL_PROD, BASE_URL_UAT } from '../constants/constants';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  constructor(private client: HttpClient) {}

  baseUrl = BASE_URL_LOCAL 
    // baseUrl = BASE_URL_DEV
      // baseUrl = BASE_URL_UAT  
      // baseUrl = BASE_URL_PROD

  get(url: string) {
    return this.client.get(this.baseUrl + url);
  }

  post(url: string, payload: any) {
    return this.client.post(this.baseUrl + url, payload);
  }

  fileUploadRequest(url: string, formData: FormData) {
    let headers = new HttpHeaders();
    // headers.append('Content-Type', 'multipart/form-data');
    // headers.append('Access-Control-Allow-Origin', '*');
    headers.append('enctype', 'multipart/form-data');
    // headers.append('Accept', 'application/json');
    return this.client.post(this.baseUrl + url, formData, { headers: headers });
  }
}
