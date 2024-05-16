import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';

@Injectable({
  providedIn: 'root'
})
export class OfficialWorkService {

  constructor(private httpService: HttpService) { }

  fethchAllOfficalWorkType():Observable<Object>|undefined{
    return this.httpService.get('/so/activity/officialWorkSubActivity');
  }

  saveOfficialActivity(payload:any):Observable<Object>|undefined{
    return this.httpService.post('/so/activity/saveSOActivity',payload)

  }

}
