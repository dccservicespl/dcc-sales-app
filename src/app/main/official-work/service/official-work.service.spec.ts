import { TestBed } from '@angular/core/testing';

import { OfficialWorkService } from './official-work.service';

describe('OfficialWorkService', () => {
  let service: OfficialWorkService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OfficialWorkService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
