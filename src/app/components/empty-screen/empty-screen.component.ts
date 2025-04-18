import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { IonModal } from '@ionic/angular';

@Component({
  selector: 'app-empty-screen',
  templateUrl: './empty-screen.component.html',
  styleUrls: ['./empty-screen.component.scss'],
})
export class EmptyScreenComponent implements OnInit {

  // @ViewChild(IonModal)
  @Input() model: any;
  @Output() retry: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  retryButton() {
    this.retry.emit(true);
  }

  ngOnInit() {
    console.log();
    
  }

}
