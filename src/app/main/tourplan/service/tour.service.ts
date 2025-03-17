import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';

@Injectable({
  providedIn: 'root'
})
export class TourService {

  constructor(private httpService: HttpService, private client: HttpClient) { }

  fetchTourActivityList():Observable<Object> {
    return this.httpService.get(`/so/tourplan/fetchAllTourPlanActivity`);
  }
  fetchBeatList(id : any):Observable<Object>  {
    return this.httpService.get(`/api/so/beats/${id}`);
  }
  fetchJointsWorkUserList(id : any):Observable<Object> {
    return this.httpService.get(`/api/user/getSrUserList?soId=${id}`);
  }
  saveTourPlan(payload : any):Observable<Object>  {
    return this.httpService.post(`/so/tourplan/saveTourPlan`, payload);
  }
  fetchTourPlan(id:any):Observable<Object>  {
    return this.httpService.get(`/so/tourplan/fetchUserActiveTourPlan?soId=${id}`);
  }
  fetchTourPlanById(id:any):Observable<Object>  {
    return this.httpService.get(`/so/tourplan/plan/${id}`);
  }
  updateTourPlanStatus(payload:any):Observable<Object>  {
    return this.httpService.post(`/so/tourplan/updateStatusofTourPlan`, payload);
  }
  fetchDropdownList(payload:any): Observable<Object> | undefined {
    return this.httpService.post('/master/fetchAllActiveDropdownValueByFieldType', payload)
  }
  fetchTotalTourplan():Observable<Object> {
    return this.httpService.get(`/so/tourplan/getTotalTourPlanDays`);
  }
  beatMapWithBeatType(payload:any):Observable<Object>  {
    return this.httpService.post(`/so/beat/saveBeatTypeMapping`, payload);
  }
  fetchBeatType(): Observable<Object> | undefined {
    return this.httpService.get('/so/beat/fetchAllBeatType')
  }
  fetchBeatListOfSO(id:any):Observable<Object>  {
    return this.httpService.get(`/so/beat/fetchBeatDetailsOfSO?soId=${id}`);
  }

  fetchActiveBeatMappingListSO(id:any):Observable<Object>  {
    return this.httpService.get(`/so/beat/getActiveBeatMapping/${id}`);
  }
}
