import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ReauthenticateComponent } from '../../dialogs/reauthenticate/reauthenticate.component';
import { User } from 'src/app/models/user.class';
import { UserService } from 'src/app/service/user/user.service';
import { ProfileSettingsComponent } from '../../dialogs/profile-settings/profile-settings.component';
import { AuthService } from 'src/app/service/firebase/auth/auth.service';
import { DialogNoFunctionComponent } from '../../dialogs/dialog-no-function/dialog-no-function.component';
import { NavigationService } from 'src/app/service/navigation/navigation.service';
import { ActivatedRoute } from '@angular/router';
import { FirestoreService } from 'src/app/service/firebase/firestore/firestore.service';
import { Thread } from 'src/app/models/thread.class';
import { BookmarksComponent } from './../../dialogs/bookmarks/bookmarks.component';
import { CurrentDataService } from 'src/app/service/current-data/current-data.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  bookmarks: any[] = [];
  isOpen: boolean = false;
  collPath: string = '';
  currentUser = new User();
  constructor(
    public dialog: MatDialog,
    private authService: AuthService,
    private userService: UserService,
    private navService: NavigationService,
    public route: ActivatedRoute,
    public firestore: FirestoreService,
    private currentDataService: CurrentDataService

  ) { }

  ngOnInit() {
    this.currentUser = this.userService.get();
    if (!this.currentUser.src) this.currentUser.src = "assets/img/user.png";
  }

  openAccountSettings(): void {
    this.dialog.open(ReauthenticateComponent);
  }

  openProfileSettings(): void {
    this.dialog.open(ProfileSettingsComponent);
  }

  openNoFunction(): void {
    this.dialog.open(DialogNoFunctionComponent);
  }

  async logout() {
    this.authService.logout();
  }
  async openBookmarks() {
    const bookmarksCollPath = `users/${this.currentUser.id}/bookmarks`;
    const bookmarksData$ = this.firestore.getCollection(bookmarksCollPath);
    bookmarksData$.subscribe((bookmarks: any[]) => {
      this.bookmarks = bookmarks;
      this.navService.navToRightBar('bookmarks', this.route);
    });
    this.isOpen = true;
  }
  closeBookmarks() {
    this.isOpen = false;
    this.navService.closeRightBar(this.route);
  }
}

