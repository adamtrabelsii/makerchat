import { Router } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {
  constructor(private router: Router) {

  }
  navigateToRegistration() {
    this.router.navigateByUrl('/registration');
  }
  navigateToLogin() {
    this.router.navigateByUrl('/login');
  }
  navigateToWhy() {
    this.router.navigateByUrl('/whymakerchat');
  }
  navigateToContact() {
    this.router.navigateByUrl('/contact');
  }
  navigateToWelcome() {
    this.router.navigateByUrl('/welcome');
  }
}
