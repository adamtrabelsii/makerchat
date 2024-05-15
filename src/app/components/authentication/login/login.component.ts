import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/service/firebase/auth/auth.service';
import { FormErrorService } from 'src/app/service/form-error/form-error.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./../authentication.component.scss']
})
export class LoginComponent {
  hide = true;
  user = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  constructor(private authService: AuthService, private formErrorService: FormErrorService) { }


  loginAsUser() {
    if (this.user.valid) {
      const email = this.user.value.email!;
      const password = this.user.value.password!;
      this.authService.login(email, password);
    }
  }
  loginFacebook() {
    this.authService.loginWithFacebook();
  }
  loginGoogle() {
    this.authService.loginWithGoogle();

  }

  getErrorMessage(formControlName: string) {
    return this.formErrorService.getMessage(this.user, formControlName)
  }
}
