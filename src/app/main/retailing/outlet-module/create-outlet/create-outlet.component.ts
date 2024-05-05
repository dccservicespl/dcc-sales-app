import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavigationExtras, Router } from '@angular/router';
import { RetailingService } from '../../service/retailing.service';
import { map } from 'rxjs';
import { Platform } from '@ionic/angular';
import { NavigationService } from 'src/app/shared/service/navigation.service';

@Component({
  selector: 'app-create-outlet',
  templateUrl: './create-outlet.component.html',
  styleUrls: ['./create-outlet.component.scss'],
})
export class CreateOutletComponent  implements OnInit {

  outletForm !: FormGroup;
  outletTypeArr: any;
  outletCatArr: any;
  errMsgButton: string = '';
  errStatus: boolean = false;
  statesArr: any = [];
  constructor(private router: Router, private fb: FormBuilder,
    private retailingService: RetailingService,
    public navigation: NavigationService,
    private platform: Platform) { 

      this.platform.backButton.subscribe(() => {
        console.log('Back Button Pressed!!!');
        
      });
  }

  ngOnInit() {
    console.log('in ngonInit...!!!');
    this.createOutletForm();
    this.fetchStatesArr().subscribe();
    this.fetchOutletType()?.subscribe();
    this.fetchOutletCategory()?.subscribe();
    
  }
  fetchStatesArr() {
    this.statesArr = [];
    return this.retailingService.fetchStates()?.pipe(
      map((res:any)=> {
        console.log(res);
        this.statesArr = res;
        
      })
    )
  }
  fetchOutletType() {
    const payload = {
      fieldType : 'outletType'
    }
    return this.retailingService.fetchDropdownList(payload)?.pipe(
      map((res:any)=> {
        console.log(res);
        this.outletTypeArr = res?.data;
        
      })
    )
  }

  fetchOutletCategory() {
    const payload = {
      fieldType : 'outletCat'
    }
    return this.retailingService.fetchDropdownList(payload)?.pipe(
      map((res:any)=> {
        console.log(res);
        this.outletCatArr = res?.data;
        
      })
    )
  }
  createOutletForm() {
    this.outletForm = this.fb.group({
      outletName: ['', Validators.required],
      address: ['', Validators.required],
      city: [''],
      state: ['', Validators.required],
      market: ['', Validators.required],
      pin: [''],
      ownerFullName: ['', Validators.required],
      ownerContactNumber: ['', Validators.required],
      ownerEmail: [''],
      gstNumber: [''],
      latitude: [''],
      longitude: [''],
      outletType: ['', Validators.required],
      outletCategory: ['']
    })
  }

  goToMapPage(){
    const payload = this.outletForm.value;
    console.log('payload-->> ', payload);
    if(this.outletForm.valid){
      this.errStatus = false;
      const navigationExtras : NavigationExtras = {
        state : payload
      }
  
      this.router.navigate(['main/retailing/outlet/add-outlet/outlet-location'], navigationExtras);
    }else{
       this.errStatus = true;
       this.errMsgButton = 'Please fill the required fileds!'
    }
    
  }

  limitInputLength(event:any){
    if(event.target.value.length>=6) {
      event.preventDefault();
      return;
  }
  }



}
