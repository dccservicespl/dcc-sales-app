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

  fetchTourPlanDtlByDate(soId:any, ipDate:any):Observable<Object> {
    return this.httpService.get(`/so/tourplan/fetchTourPlanDtlByDate?soId=${soId}&ipDate=${ipDate}`);
  }

  // fetchOutletDetails(outletId: any):Observable<Object> {
  //   return this.httpService.get(`/so/fetchOutletDetails?outletId=${outletId}`);
  // }

  saveSoActivity(payload: any):Observable<Object> {
    return this.httpService.post(`/so/activity/saveSOActivity`, payload);
  }

  fetchDistributorDetails(soId: any):Observable<Object> {
    return this.httpService.get(`/so/activity/fetchDistributorOfUser?soId=${soId}`);
  }

  saveOrder(payload: any):Observable<Object> {
    return this.httpService.post(`/so/activity/saveOrder`, payload);
  }

  fetchOutletDetails(payload: any):Observable<Object> {
    return this.httpService.get(`/so/activity/getOutletDetails?soId=${payload?.soId}&outletId=${payload?.outletId}&beatId=${payload?.beatId}&monYr=${payload?.monYr}`);
  }

  changeBeatReq(payload: any) :  Observable<Object>{
    return this.httpService.post(`/so/beat/beatChangeReq`,payload);
  }
  fetchBeactChangeReqList(id : any):Observable<Object> | undefined {
    return this.httpService.get(`/so/beat/getReqBySoId/${id}`);
  }




}
