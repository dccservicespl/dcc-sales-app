import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RefreshService {
  private refresh: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );
  private mainLayoutLocalStoreCheck: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);

  public getRefresh(): Observable<boolean> {
    return this.refresh.asObservable();
  }

  public setRefresh(value: boolean): void {
    this.refresh.next(value);
  }

  public getLocalDataCheck(): Observable<boolean> {
    return this.mainLayoutLocalStoreCheck.asObservable();
  }

  public setLocalDataCheck(value: boolean): void {
    console.log('set localData..');
    this.mainLayoutLocalStoreCheck.next(value);
  }
}
