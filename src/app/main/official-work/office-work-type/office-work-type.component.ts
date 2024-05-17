import { Component, OnInit } from '@angular/core';
import { OfficialWorkService } from '../service/official-work.service';
import { catchError, map, throwError } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-office-work-type',
  templateUrl: './office-work-type.component.html',
  styleUrls: ['./office-work-type.component.scss'],
})
export class OfficeWorkTypeComponent {

  officialWorkTypeList: any;

  constructor(private officialWorkService : OfficialWorkService,
    private route: Router
  ) { }

  ionViewDidEnter(){
    this.callOfficialWorkType()?.subscribe({});
  }


  callOfficialWorkType(){
    const response = this.officialWorkService.fethchAllOfficalWorkType()?.pipe(
      map((res:any) =>{
        if(res.status === 200) {
          console.log(res?.data);
          this.officialWorkTypeList = res?.data;
        }else {
          this.officialWorkTypeList=[]
        }
      }),
      catchError((err:any)=>{
        console.log(err);
        return throwError(()=>err);
        
      })
    );
    return response;

  }

  goToOfficeReson(reasonId:any,subReason:any){
    const data = {
      reasonId: reasonId,
      subReason: subReason
  };
    localStorage.setItem('officeWorkSubReason', JSON.stringify(data));
    this.route.navigate(['/main/officialWork/officeReason/',reasonId])

  }

}
