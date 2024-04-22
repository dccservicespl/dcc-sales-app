/* eslint-disable @angular-eslint/use-lifecycle-interface */
import { Component, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { PluginListenerHandle } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { ToastController } from '@ionic/angular';
import { RefreshService } from '../shared/service/refresh.service';

@Component({
    selector: 'app-users',
    templateUrl: './main.page.html',
    styleUrls: ['./main.page.scss'],
})
export class MainPage {

  networkListner!: Promise<PluginListenerHandle>;
  status:boolean | undefined;
  model: any = {};

    constructor(private router: Router,
        private refreshService: RefreshService, private ngZone: NgZone,
        private toastController: ToastController){
        console.log("Main Page...");
        // this.networkListner
        this.initialApp();
        
    }
    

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
          this.ngOnDestroy();
        }
      }

      checkStatus(event:any) {
        this.initialApp();
      }
    
      async ngOnDestroy() {
        // this.backButtonSubscription.unsubscribe();
        if(this.networkListner) 
          (await this.networkListner).remove();
      }

    goToDashboard(){
        this.router.navigate(['/main']);
      }
 }
