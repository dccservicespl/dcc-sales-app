import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UpdateService {

  appCurrentVersion: BehaviorSubject<string> = new BehaviorSubject<string>(
    '1.0'
  );

  constructor() { }
}
