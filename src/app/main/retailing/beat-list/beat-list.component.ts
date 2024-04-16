import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-beat-list',
  templateUrl: './beat-list.component.html',
  styleUrls: ['./beat-list.component.scss'],
})
export class BeatListComponent   {

  constructor(private route:Router) { }

  gotoOutlet(){
    this.route.navigate(['main/retailing/outlet-list']);
  }



}
