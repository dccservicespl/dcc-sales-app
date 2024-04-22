import { Injectable, NgZone } from '@angular/core';
import { PluginListenerHandle } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NoInternetService {

    networkListner!: Promise<PluginListenerHandle>;
    status:boolean | undefined;
    model: any = {};
//   private refresh: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  constructor(private ngZone: NgZone) { }

  async initialApp(){
    this.networkListner = Network.addListener('networkStatusChange', status => {
      this.ngZone.run(() => {
        this.changeStatus(status);
      });
      // console.log('Network status changed', status);
    });
    
    const status = await Network.getStatus();
    this.changeStatus(status);
    console.log('Network status:', status, this.networkListner);
  }

  changeStatus(status:any) {
    console.log(status);
    
    this.status = status?.connected;
    console.log(this.status);
    
    if(!this.status) {
      console.log('in modal');
      // this.presentToast('top', this.status)
      
      this.model = { 
        background: '/assets/images/error.png', 
        title: 'No Connection', 
        subtitle: 'Your internet connection was', 
        description: "interrupted, Please retry.", 
        titleColor: 'dark', 
        color: 'medium', 
        button: 'RETRY', 
        buttonColor: 'dark' 
      };
      this.removeNetworkListen();
    }
  }

  checkStatus(event:any) {
    this.initialApp();
  }

  async removeNetworkListen() {
    // this.backButtonSubscription.unsubscribe();
    if(this.networkListner) 
      (await this.networkListner).remove();
  }

}
