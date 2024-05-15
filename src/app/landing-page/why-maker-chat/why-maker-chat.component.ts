import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-why-maker-chat',
  templateUrl: './why-maker-chat.component.html',
  styleUrls: ['./why-maker-chat.component.scss']
})
export class WhyMakerChatComponent {
  showAdditionalText: boolean = false;

  constructor(private router: Router) {



  }
  readMore(): void {
    this.showAdditionalText = !this.showAdditionalText;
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
  } navigateToWelcome() {
    this.router.navigateByUrl('/welcome');
  }
}
