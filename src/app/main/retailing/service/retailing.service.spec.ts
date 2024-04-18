import { TestBed } from '@angular/core/testing';

import { RetailingService } from './retailing.service';

describe('RetailingService', () => {
  let service: RetailingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RetailingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
