import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TourService } from '../service/tour.service';
import { catchError, map, throwError } from 'rxjs';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-beat-beat-type-map',
  templateUrl: './beat-beat-type-map.component.html',
  styleUrls: ['./beat-beat-type-map.component.scss'],
})
export class BeatBeatTypeMapComponent implements OnInit  {

  userDetails: any;
  loaded = false;
  beatList: any[] = [];
  beatMapForm !: FormGroup;
  beatTypeArr: any;
  soBeatAndBeatType : any[]=[];


  constructor( private router: Router,private tourplanService : TourService, private fb: FormBuilder,
     private loadingController: LoadingController, private alertController: AlertController,
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  ngOnInit(): void {
    // this.fetchSoBeatandBEatType()?.subscribe()
    this.initializeForm();

    this.fetchSoBeatandBEatType()?.subscribe(() => {
      this.callBeatList()?.subscribe(() => {
        this.populateBeats();
      });
    });

    // this.callBeatList();
  }

  ionViewDidEnter() {

    // this.callBeatList()?.subscribe({});
    this.fetchBeatType()?.subscribe({});
    // setTimeout(() => {
    //   this.fetchBeatTypeMstBySoId()?.subscribe({});
    // }, 1000);
  }

  initializeForm(){
    this.beatMapForm = this.fb.group({
      beats: this.fb.array([]) // FormArray to hold beat-related fields
    });
  }

  get beats(): FormArray {
    return this.beatMapForm.get('beats') as FormArray;
  }


  // populateBeats() {
  //   if (!this.beatList.length) {
  //     console.warn('No beats available for the SO');
  //     return;
  //   }
  //   this.beatList.forEach((beat) => {
  //       // Find the corresponding beatTypeId from soActiveBeatAndBeatType
  //       const activeBeat = this.soBeatAndBeatType.find(
  //         (active: any) =>{
  //           active.beatID?.id === beat.beatId
  //           console.log("beatId-->", active.beatID?.id, "-----" );

  //         }
  //       );
  //     const group = this.fb.group({
  //       soId:this.userDetails,
  //       beatId: [beat],
  //       beatName: [beat.beatName, Validators.required],
  //       // beatTypeId: ['', Validators.required]
  //       beatTypeId: activeBeat ? activeBeat.id : null,
  //     });
  //     this.beats.push(group);
  //   });
  // }

populateBeats() {
    if (!this.beatList.length) {
      console.warn('No beats available for the SO');
      return;
    }

    this.beats.clear();
    this.beatList.forEach((beat) => {
      console.log("Processing beat--->", beat);
      const matchedBeat = this.soBeatAndBeatType?.find(
        (item: any) => {
          console.log('Checking item--->', item);
          console.log('Comparing beatId--->', item.beatId?.id, 'with', beat?.beatId);
          return item.beatId?.id === beat?.beatId;
        }
          // item.beatId?.id === beat?.beatId
      );
      console.log("match beat--->", matchedBeat);
      const group = this.fb.group({
        soId:this.userDetails,
        beatId:  [beat],
        beatName: [beat.beatName, Validators.required],
        beatTypeId: [null],
        beatTypeName: ['']
      });
      this.beats.push(group);
    });
    this.fetchBeatTypeMstBySoId()?.subscribe({});
    console.log("patch beat with beat type--->", this.beats);
    console.log('Form Array after populate:', this.beatMapForm.value);
  }

  callBeatList() {
      // const soId = this.activateRoute.snapshot.params['id'];
      const soId = this.userDetails?.userId;
      this.loaded = false;
      const response = this.tourplanService.fetchBeatList(soId)?.pipe(
        map((res: any) => {
          if (res.status === 200) {
            console.log(res?.data);
            this.beatList = res?.data;
            // this.fetchBeatType()?.subscribe();
            // this.populateBeats();
            this.loaded = true;
          } else {
            this.beatList = [];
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

  fetchBeatType() {
      return this.tourplanService.fetchBeatType()?.pipe(
        map((res:any)=> {
          console.log(res);
          this.beatTypeArr = res?.data;
          this.populateBeats();
          console.log(this.beatTypeArr);
        })
      )
  }


  fetchBeatTypeMstBySoId() {
    return this.tourplanService.fetchActiveBeatMappingListSO(this.userDetails?.userId)?.pipe(
      map((res:any)=> {
        console.log("fetchBeatTypeMstBySoId",res);
        // this.beatTypeArr = res?.data;
        // this.populateBeats();
        // console.log(this.beatTypeArr);
        if(res?.data.length > 0){
          this.patchBeatTypeForm(res?.data);
        }
      })
    )
}
  patchBeatTypeForm(beatTypeMstDtl: any) {
    // this.beats
    console.log("beats--->",this.beats);
    for (let index = 0; index < this.beats.length; index++) {
      beatTypeMstDtl.forEach((element:any) => {
        // console.log(element?.beatId?.id, this.beats?.at(index).get('beatId')?.value.beatId);
        // console.log(this.beats?.at(index).get('beatId')?.value?.beatId === element?.beatId?.id);

        if(this.beats?.at(index).get('beatId')?.value?.id === element?.beatId?.id){
          console.log("beat Type---->",element?.beatTypeId);

          this.beats.at(index).patchValue({
            beatTypeId: element?.beatTypeId?.id,
            beatTypeName: element?.beatTypeId?.beatType

          })
        }
      });
    }
  }


  mapBeatWithBEatType(){
    const payload = this.beatMapForm.value;
    console.log("BEats--->",payload.beats);
    const beatTypeMappingList = payload.beats.map((beat: any) => ({
      soId: {
        id: beat.soId?.userId,
      },
      beatId: {
        id: beat.beatId?.id,
      },
      beatTypeId: {
        id: beat.beatTypeId
      },
      beatAndTypeName: beat.beatName+"-"+beat.beatTypeName,
      activeFlag: true,
    }));
    console.log('Formatted beatTypeMappingList:', beatTypeMappingList);
    // return
    if (this.beatMapForm.valid) {
      this.loadingController
        .create({
          message: 'Loading...',
        })
        .then((loading: any) => {
          loading.present();
          this.tourplanService.beatMapWithBeatType({ beatTypeMappingList }).subscribe(
            (res: any) => {
              loading.dismiss();
              if (res.status === 200) {
                this.router.navigate(['/main/tourplan/create-tourplan']);
              }
            },
            (error: any) => {
              loading.dismiss();
              console.error('Error in mapping beats:', error);
            }
          );
        });
    } else {
      console.error('Form is not valid!');
    }
  }

  onBeatTypeChange(index: number, event: any){
  // // const beatTypeId = this.beats.at(index).get('beatTypeId')?.value;
  // const selectedType = event.detail.value;
  // const beatTypeId = selectedType
  // const beatId = this.beats.at(index).get('beatId')?.value;
  // console.log("selected type--->", selectedType);

  // console.log("Beat ID:", beatId);
  // console.log("Beat Type ID:", beatTypeId);
  // console.log("this . beats", this.beats)

  // this.beats.controls.forEach((control) => {
  //   if (control.get('beatId')?.value?.id === beatId) {
  //       control.patchValue({
  //           beatTypeId: { id: beatTypeId },
  //       });
  //   }
  // });

  // // this.beats.at(index).patchValue({
  // //   beatId: { id: beatId },
  // // })
  //   console.log("select beat type--> ", this.beats);

  const selectedId = event.detail.value;

  const selectedType = this.beatTypeArr.find((type: { id: any; }) => type.id === selectedId);
  if (!selectedType) return;

  // Get the form group at the current index
  const group = this.beats.at(index);

  group.patchValue({
    beatTypeId: selectedType.id,              // patch as number
    beatTypeName: selectedType.beatType       // update name
  });

  console.log("Updated group:", group.value);


  }

  goToBackPage(){
    this.alertController.create({
      // header: 'Store Check-Out',
      // subHeader: 'Enter information requested',
      message: 'Are you sure you want to Exit? Your Data will be lost!',
      buttons: [
        {
          text: 'Cancel',
          handler: (data: any) => {
            console.log('Canceled', data);
          }
        },
        {
          text: 'Ok',
          handler: async (data: any) => {
            this.router.navigate(['/main/tourplan/my-tourplan'])
          }
        }
      ]
    }).then((res:any) => {
      res.present();
    });
  }

  fetchSoBeatandBEatType() {
    const soId = this.userDetails?.userId;
    return this.tourplanService.fetchBeatListOfSO(soId)?.pipe(
      map((res:any)=> {
        console.log(res);
        this. soBeatAndBeatType= res?.data;
        console.log(this.beatTypeArr);
      })
    )
}


}


