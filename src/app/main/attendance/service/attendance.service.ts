import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';
import { LocationAccuracy } from "@awesome-cordova-plugins/location-accuracy/ngx";

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  // constructor(private httpService: HttpService,
  //   private locationAccuracy: LocationAccuracy
  // ) { }

  // fetchuserDetails(): Observable<Object>{
  //   return this.httpService.get('/api/user/fetchUserDetails')
  //   }

  //   async enableLocation() {
  //     try {
  //       const canRequest: boolean = await this.locationAccuracy.canRequest();
  //       console.log('canrequest: ', canRequest);
  //       if(canRequest) {
  //         await this.locationAccuracy.request(this.locationAccuracy.REQUEST_PRIORITY_HIGH_ACCURACY);
  //         console.log('Request successful');
  //         return true;
  //       }
  //       return false;
  //     } catch(e) {
  //       console.log(e);
  //       throw(e);
  //     }
  //   }
}
