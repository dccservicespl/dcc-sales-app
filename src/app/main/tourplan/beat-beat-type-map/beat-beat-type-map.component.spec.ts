import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { BeatBeatTypeMapComponent } from './beat-beat-type-map.component';

describe('BeatBeatTypeMapComponent', () => {
  let component: BeatBeatTypeMapComponent;
  let fixture: ComponentFixture<BeatBeatTypeMapComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BeatBeatTypeMapComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(BeatBeatTypeMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
