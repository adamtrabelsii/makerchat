import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})

export class ContactComponent {

  hide = true;
  user = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    report: new FormControl('', [Validators.required, Validators.minLength(6)]),
    name: new FormControl('', [Validators.required])
  });
  constructor(private router: Router, private http: HttpClient) {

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
  onSubmit() {

  }
}


