import { Component, OnInit } from '@angular/core';
import { RetailingService } from '../../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { REACTIVE_NODE } from '@angular/core/primitives/signals';
import { Router } from '@angular/router';

@Component({
  selector: 'app-no-order-reson',
  templateUrl: './no-order-reson.component.html',
  styleUrls: ['./no-order-reson.component.scss'],
})
export class NoOrderResonComponent {
  constructor(private retailingService: RetailingService, private route: Router) {}

  noOrderReason: any[] = [
    {
      id: 1,
      name: 'Product Related Issue',
    },
    {
      id: 2,
      name: 'Distributor Related Issue',
    },
    {
      id: 3,
      name: 'Company Related Issue',
    },
    {
      id: 4,
      name: 'Competitior Related Issue',
    },
    {
      id: 5,
      name: 'Shop Related Issue',
    },
    {
      id: 6,
      name: 'More Factors',
    },
  ];

  reasonList:any
  showSubReason:boolean=false
  rootreasonName!:string


  noResonSubCategory(id: number) {
    console.log(id);
    const selectedReason = this.noOrderReason.find(reason => reason.id === id);
    this.rootreasonName = selectedReason ? selectedReason.name : ''
    
    this.retailingService.fetchNoReasonCategory(id)?.pipe(
        map((res: any) => {
          if (res.status === 200) {
            console.log(res.data);
            return res.data; 
          } else {
            throw new Error('Unexpected status code');
          }
        }),
        catchError((err: any) => {
          console.log(err);
          return throwError(() => err);
        })
      )
      .subscribe({
        next: (data: any) => {
          this.reasonList = data;
          this.showSubReason = true
          console.log("reasonList---->",this.reasonList);
          
        },
        error: (error: any) => {
        }
      });
  }

  toggleShowReason(){
    if(this.showSubReason)
this.showSubReason =false  
    else 
    this.route.navigate(['/main/retailing/order']);
  }
}
