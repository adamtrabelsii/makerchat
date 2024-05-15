import { Injectable } from '@angular/core';
import { Auth, signOut, UserCredential, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, confirmPasswordReset, applyActionCode, updateEmail, updatePassword, deleteUser, reauthenticateWithCredential, EmailAuthProvider, signInWithRedirect, FacebookAuthProvider } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { CurrentDataService } from '../../current-data/current-data.service';
import { PushupMessageService } from '../../pushup-message/pushup-message.service';
import { UserService } from '../../user/user.service';
import { AuthErrorService } from './auth-error.service';
import { FirestoreService } from '../firestore/firestore.service';
import { GoogleAuthProvider } from "firebase/auth";

const provider = new GoogleAuthProvider();
const provider2 = new FacebookAuthProvider();
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  userCredential!: UserCredential;
  currentUserId?: string;

  constructor(

    private auth: Auth,
    private router: Router,
    private userService: UserService,
    private currentDataService: CurrentDataService,
    private pushupMessage: PushupMessageService,
    private authError: AuthErrorService,
    private firestoreService: FirestoreService
  ) {
  }

  setUid() {
    this.currentUserId = this.auth.currentUser?.uid;
    this.userService.uid = this.auth.currentUser?.uid;
  }

  async login(email: string, password: string) {
    await signInWithEmailAndPassword(this.auth, email, password!)
      .then((user: UserCredential) => {
        if (user.user?.emailVerified) {
          this.router.navigate(['/client']);
        } else {
          this.router.navigate(['/verification']);
        }
      }).catch((error) => {
      });
  }

  async logout() {
    this.currentDataService.clearByLogout()
    await signOut(this.auth)
      .then(() => {
      }).catch((error) => {
      });
  }

  async createUserWithEmailAndPassword(email: string, password: string) {
    await createUserWithEmailAndPassword(this.auth, email, password)
      .then((user: UserCredential) => {
        this.sendEmailVerification(user);
        this.userCredential = user;
      })
      .catch((error) => {
      });
  }

  async sendEmailVerification(user: UserCredential) {
    await sendEmailVerification(user.user)
      .then(() => {
        this.router.navigate(['/verification']);
      });
  }

  async sendPasswordResetEmail(email: string) {
    await sendPasswordResetEmail(this.auth, email)
      .then(() => {
        this.router.navigate(['/login']);
      })
      .catch((error) => {
      });
  }

  async confirmPasswordReset(oobCode: string, password: string) {
    await confirmPasswordReset(this.auth, oobCode, password!)
      .then(() => {
        this.router.navigate(['/login']);
      }).catch((error) => {
      });
  }

  async applyActionCode(oobCode: string) {
    await applyActionCode(this.auth, oobCode)
  }

  async updateEmail(email: string) {
    await updateEmail(this.auth.currentUser!, email)
      .then(() => {
        this.userService.currentUser.mail = email!;
        this.updateUserData();
        sendEmailVerification(this.auth.currentUser!)
        this.logout();
      })
      .catch((error) => {
      });
  }

  async updatePassword(password: string) {
    await updatePassword(this.auth.currentUser!, password)
      .then(() => {
      }).catch((error) => {
      });
  }

  async deleteUser() {
    this.currentDataService.clearByLogout();
    await this.firestoreService.deleteDocument('users', this.currentUserId!);
    await deleteUser(this.auth.currentUser!)
      .then(() => {
      }).catch((error) => {
      });
  }

  async reauthenticate(password: string) {
    const credential = EmailAuthProvider.credential(this.auth.currentUser!.email!, password!)
    await reauthenticateWithCredential(this.auth.currentUser!, credential)
      .catch((error) => {
      });
  }

  async updateUserData() {
    await this.firestoreService.updateUser(this.userService.get().toJson());
  }
  async loginWithGoogle() {

    await signInWithRedirect(this.auth, provider);
  }
  async loginWithFacebook() {

    await signInWithRedirect(this.auth, provider2);
  }
}
