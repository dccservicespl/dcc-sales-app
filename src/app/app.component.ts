import { Component, NgZone } from '@angular/core';
import { PluginListenerHandle } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { RefreshService } from './shared/service/refresh.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  
  
  constructor(private refreshService: RefreshService, private ngZone: NgZone,
    private toastController: ToastController) {
    // this.initialApp();
  }

  
}
