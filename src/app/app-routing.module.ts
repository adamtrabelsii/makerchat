import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


// Authentication Components
import { ForgotpasswordComponent } from './components/authentication/forgotpassword/forgotpassword.component';
import { LoginComponent } from './components/authentication/login/login.component';
import { RegistrationComponent } from './components/authentication/registration/registration.component';
import { SetnewpasswordComponent } from './components/authentication/setnewpassword/setnewpassword.component';
import { VerifyuserComponent } from './components/authentication/verifyuser/verifyuser.component';

// Main Components
import { MainComponent } from './components/main/main.component';
import { AuthFirebaseGuard } from './guard/auth-firebase.guard';
import { NewMessageComponent } from './components/main/dashboard/mat-drawer-content/new-message/new-message.component';
import { ChannelBarComponent } from './components/main/dashboard/mat-drawer-content/channel-bar/channel-bar.component';
import { InfocardComponent } from './components/main/dashboard/mat-drawer-right/infocard/infocard.component';
import { ThreadBarComponent } from './components/main/dashboard/mat-drawer-right/thread-bar/thread-bar.component';
import { AllChannelsComponent } from './components/main/dashboard/mat-drawer-content/all-channels/all-channels.component';
import { BookmarksBarComponent } from './components/main/dashboard/mat-drawer-right/bookmarks-bar/bookmarks-bar.component';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { WhyMakerChatComponent } from './landing-page/why-maker-chat/why-maker-chat.component';
import { ContactComponent } from './landing-page/contact/contact.component';
import { CallComponent } from './call/call.component';


const routes: Routes = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'registration', component: RegistrationComponent },
  { path: 'verification', component: VerifyuserComponent },
  { path: 'reset', component: ForgotpasswordComponent },
  { path: 'response', component: SetnewpasswordComponent },
  { path: 'welcome', component: LandingPageComponent },
  { path: 'whymakerchat', component: WhyMakerChatComponent },
  { path: 'contact', component: ContactComponent },

  {
    path: 'client', component: MainComponent, canActivate: [AuthFirebaseGuard],
    children: [
      { path: 'newMessage', component: NewMessageComponent },
      { path: ':id', component: ChannelBarComponent },

      { path: 'profile/:id', component: InfocardComponent, outlet: 'right' },
      { path: ':id/:id', component: ThreadBarComponent, outlet: 'right' },
      { path: 'bookmarks', component: BookmarksBarComponent, outlet: 'right' },
      { path: '**', redirectTo: 'JvQpkqmvdwR64qNbzc0k' }
    ]
  },
  { path: '**', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
