import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { pendingRequestGuard } from './pending-request.guard';

describe('pendingRequestGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => pendingRequestGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
