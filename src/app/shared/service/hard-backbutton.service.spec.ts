import { TestBed } from '@angular/core/testing';

import { HardBackbuttonService } from './hard-backbutton.service';

describe('HardBackbuttonService', () => {
  let service: HardBackbuttonService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HardBackbuttonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
