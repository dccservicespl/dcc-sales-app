import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';

@Injectable({
  providedIn: 'root'
})
export class JointWorkService {
  

  constructor(private httpService: HttpService, private client: HttpClient) { }

  fetchBeatList(id : any):Observable<Object> | undefined {
    return this.httpService.get(`/api/so/beats/${id}`);
  }

  fetchOutletList(id:any, compZone:any): Observable<Object> | undefined {
    return this.httpService.get(`/api/so/outlets/${id}/${compZone}`);
  }

  fetchDropdownList(payload:any): Observable<Object> | undefined {
    return this.httpService.post('/master/fetchAllActiveDropdownValueByFieldType', payload)
  }


  saveSoActivity(payload: any):Observable<Object> {
    return this.httpService.post(`/so/activity/saveSOActivity`, payload);
  }

  fetchDistributorDetails(soId: any):Observable<Object> {
    return this.httpService.get(`/so/activity/fetchDistributorOfUser?soId=${soId}`);
  }
  
  fetchJointsWorkUserList(id : any):Observable<Object> {
    return this.httpService.get(`/api/user/getSrUserList?soId=${id}`);
  }

  
  


}
