import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OutletDetailService {

  private outletList = new BehaviorSubject<any>(null);

  constructor() { } 

  getDataList():Observable<any>{
    return this.outletList.asObservable();
  }

  updateDataList(data:any){
    this.outletList.next(data);

  }
}
