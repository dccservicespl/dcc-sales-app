import { HttpBackend, HttpSentEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpService:HttpService) {

   }

   fetchTimeLine(payload:any):Observable<Object>|undefined{
    return this.httpService.post('/so/activity/timeLine',payload);
   }

   fetchTodaysActivity(soId:any):Observable<Object>|undefined{
    return this.httpService.get(`/so/activity/getSOActivitySummary?soId=${soId}`);
   }
  checkPendingRequests(soId: any): Observable<Object> {
    return this.httpService.get(`/so/beat/getReqBySoId/${soId}`)
  }
  fetchoutletList(id : any):Observable<Object> | undefined {
    return this.httpService.get(`/api/so/outletOfSo/${id}`);
  }

}
