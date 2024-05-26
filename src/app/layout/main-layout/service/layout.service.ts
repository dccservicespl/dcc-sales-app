import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {

  constructor(private httpService: HttpService) { }

  updateEndDatetime(payload:any):Observable<Object> | undefined{
    return this.httpService.post('/so/activity/updateEndDateTime',payload);

  }

}
