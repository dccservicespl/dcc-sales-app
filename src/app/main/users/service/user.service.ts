import { HttpBackend, HttpSentEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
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
}
