import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';

@Injectable({
  providedIn: 'root'
})
export class RetailingService {

  constructor(private httpService: HttpService, private client: HttpClient) { }

  fetchBeatList(id : any):Observable<Object> | undefined {
    return this.httpService.get(`/api/so/beats/${id}`);
  }

  addBeat(payload :any):Observable<Object> | undefined {
    return this.httpService.post(`/api/so/beats/save`,payload);
  }
  savePurchase(payload:any): Observable<Object> | undefined {
    return this.httpService.post('/stock/save', payload)
  }
  
  fetchProductList(): Observable<Object> | undefined {
      return this.httpService.get('/product/getproduct')
    }

  fetchOutletList(id:any, compZone:any): Observable<Object> | undefined {
    return this.httpService.get(`/api/so/outlets/${id}/${compZone}`);
  }

  fetchDropdownList(payload:any): Observable<Object> | undefined {
    return this.httpService.post('/master/fetchAllActiveDropdownValueByFieldType', payload)
  }

  // https://api.countrystatecity.in/v1/countries/IN/states

  fetchStates() {
    return this.client.get('https://api.countrystatecity.in/v1/countries/IN/states', {headers: {'X-Cscapi-Key': 'QzFMYlZtSmRMMVBRcGx4Mm12V2VqSTBXTEVKZFFpbkpTamdocndHaQ=='}});
  }

  fetchNoReasonCategory(id:any):Observable<Object> | undefined {
    return this.httpService.get(`/api/so/fetchNoOrderReasonList?parent=${id}`);
  } 
}
