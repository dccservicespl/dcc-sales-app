import { UserService } from 'src/app/main/users/service/user.service';
import { Component, OnInit } from '@angular/core';
import { catchError, map, throwError, shareReplay, of, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Share } from '@capacitor/share';
import { RetailingService } from '../../retailing/service/retailing.service';
import { HttpService } from 'src/app/shared/service/http.service';

@Component({
  selector: 'app-share-order',
  templateUrl: './share-order.component.html',
  styleUrls: ['./share-order.component.scss'],
})
export class ShareOrderComponent {
  userDetails: any;
  loaded = false;
  outletList: any = [];
  outletDtl: any;
  outletImg: any = '';
  totalOfLastFiveOrders = 0;

  constructor(
    private userService: UserService,
    private router: Router,
    private alertController: AlertController,
    private retailingService: RetailingService,
    private httpService: HttpService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  ionViewDidEnter() {
    this.callOutletList()?.subscribe({});
  }

  callOutletList() {
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response = this.userService.fetchoutletList(soId)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.outletList = res?.data;
          this.loaded = true;
        } else {
          this.outletList = [];
        }
      }),
      catchError((err: any) => {
        console.log(err);
        this.loaded = true;
        return throwError(() => err);
      })
    );
    return response;
  }

  // callOutletDetails(id:any, beatId:any) {
  //   const payload = {
  //     soId: this.userDetails?.userId,
  //     // outletId: this.activatedRoute.snapshot.params['id'],
  //     outletId:id,
  //     beatId: beatId,
  //     monYr: this.getCurrentMonYr()
  //   }
  //   const response$ = this.retailingService.fetchOutletDetails(payload)?.pipe(
  //     map((res:any) => {
  //       if(res.status === 200){
  //         console.log(res?.data);
  //         this.outletDtl = res?.data;
  //         // console.log(this.outlet?.outlet_image.split('outlet\\')[1]);

  //         // this.outletImg = this.httpService.baseUrl + `/master/showMedia?imageName=${res?.data?.outlet_image.split('outlet/')[1]}&formType=OUTLET`;

  //         if(res?.data?.last_5_orders?.length > 0){
  //           this.totalOfLastFiveOrders = res?.data?.last_5_orders.map((a:any) => +a?.totalAmountOfItem).reduce(function(a:any, b:any)
  //           {
  //             return a + b;
  //           });

  //         // if (res?.data?.last_5_orders?.length > 0) {
  //         //   const sortedOrders = res.data.last_5_orders.sort((a: any, b: any) => {
  //         //     return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
  //         //   });
  //          }
  //       }
  //     })
  //   )

  //   return response$;
  // }
  callOutletDetails(id: any, beatId: any): Observable<any> {
    const payload = {
      soId: this.userDetails?.userId,
      outletId: id,
      beatId: beatId,
      monYr: this.getCurrentMonYr(),
    };

    return this.retailingService.fetchOutletDetails(payload).pipe(
      map((res: any) => {
        console.log('API response inside map -->', res);
        return res;
      }),
      catchError((error) => {
        console.error('API error:', error);
        return of(null); // prevent breaking the observable chain
      })
    );
  }

  getCurrentMonYr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0'); // Ensure two digits
    return `${year}-${month}`;
  }
  async goToBackPage() {
    this.alertController
      .create({
        // header: 'Store Check-Out',
        // subHeader: 'Enter information requested',
        message: 'Are you sure you want to Exit?',
        buttons: [
          {
            text: 'Cancel',
            handler: (data: any) => {
              console.log('Canceled', data);
            },
          },
          {
            text: 'Ok',
            handler: async (data: any) => {
              // this.saveActivity();
              this.router.navigate(['/main']);
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }
  async shareButton(id: any, beatId: any) {
    this.callOutletDetails(id, beatId).subscribe({
      next: async (res: any) => {
        console.log('API response --->', res);
        if (res?.status === 200 && res?.data?.last_5_orders?.length > 0) {
          const sortedOrders = res.data.last_5_orders.sort((a: any, b: any) => {
            return (
              new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime()
            );
          });
          const recentOrder = sortedOrders[0];
          console.log('Recent Order--->', recentOrder);
          const productsText = recentOrder.orderDtlVo
            .map((item: any, index: number) => {
              return `${index + 1}. ${item.productId?.productName},${item.productId?.size
                } ${item.productId?.unit},Mrp ${item.productId?.productMRP}
            Unit Price: ₹${item.productId?.productMRP}
            Qty: ${item.noOfProduct}(Pcs)
            Value: ₹${item.amountOfProduct}`;
            })
            .join('\n\n\t\t');

          const shareText = `Order Summary

          Name : ${recentOrder?.soId?.fullName}
          Company Name : "OJB Herbals Pvt Ltd"
          Beat :${recentOrder?.beatId?.beatName}
          Date:${new Date(recentOrder?.createdOn).toLocaleDateString()}
          Order Time: ${new Date(recentOrder?.createdOn).toLocaleTimeString()}
          Outlet Name : ${recentOrder?.outletId?.outletName}
          Address : ${recentOrder?.outletId?.address}
          Contact Number : ${recentOrder?.soId?.contactNumber}
          ----------------------------
          Orderd Product:

        ${productsText}
          ----------------------------

          Total Quantity(Unit): ${recentOrder.totalNoOfItem}(Pcs)
          Total Order Value: ₹${recentOrder.totalAmountOfItem}
           View Order:
https://ojbherbals.com`;
          console.log('Share Text Preview:\n', shareText);
          const encodedText = encodeURIComponent(shareText);
          const url = `https://wa.me/?text=${encodedText}`;
          window.open(url, '_system');
          await Share.share({
            title: 'Order Details',
            text: shareText,
            url: `https://ojbherbals.com/?text=${encodedText}`

          });
        } else {
          await Share.share({
            title: 'No Order Found',
            text: 'No recent order available to share.',
          });
        }
      },
      error: async (err) => {
        console.error('Error loading outlet details:', err);
        await Share.share({
          title: 'Error',
          text: 'Could not fetch order details.',
        });
      },
    });
    // if(id){
    //   await Share.share({
    //     text: 'Really awesome thing you need to see right meow',
    //   });
    // }
  }
}
