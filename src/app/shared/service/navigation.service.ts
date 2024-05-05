import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from "@angular/router";
import { Location } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  public pageTitle : any;
  public navigationStack : any;
  public roots : any;

  constructor(
    public router: Router,
    public location: Location,
  ) {
    this._trackPageTitle();
    this._recordNavigationStack();
  }

  public setRoots(roots: Array<string>) {
    this.roots = roots;
  }

  public goBack(): void {
    this.navigationStack.pop();

    if (this.canGoBack())
      this.location.back();
  }

  public canGoBack(): boolean {
    if (this.navigationStack.length > 0 && !this.roots.includes(this.pageTitle))
      return true;
    return false;
  }

  private _trackPageTitle(): void {
    this.router.events.subscribe(event => {
      this.pageTitle = this.location.path().replace(/\/.*?\//g, "New Outlet Step 1 of 4").replace(/[-\/]/g, ' ');
    });
  }

  private _recordNavigationStack(): void {
    this.navigationStack = new Array();

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd)
        this.navigationStack.push(event.urlAfterRedirects);
    });
  }
}