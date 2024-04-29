import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OutletDetailService {

  private outletList = new BehaviorSubject<any>([]);

  constructor() { } 

  getDataList(){
    return this.outletList.asObservable();
  }

  updateDataList(data:any){
    this.outletList.next(data);

  }
}
