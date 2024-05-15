import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, Observable } from 'rxjs';
import { User } from 'src/app/models/user.class';
import { CurrentDataService } from 'src/app/service/current-data/current-data.service';
import { FirestoreService } from 'src/app/service/firebase/firestore/firestore.service';
import { NavigationService } from 'src/app/service/navigation/navigation.service';
import { UserService } from 'src/app/service/user/user.service';
import { ProfileSettingsComponent } from '../../../dialogs/profile-settings/profile-settings.component';
import { ReauthenticateComponent } from '../../../dialogs/reauthenticate/reauthenticate.component';
import { Channel } from 'src/app/models/channel.class';

@Component({
  selector: 'app-infocard',
  templateUrl: './infocard.component.html',
  styleUrls: ['./infocard.component.scss']
})
export class InfocardComponent {
  user$: Observable<any> = EMPTY;
  user = new User();
  userActive?: boolean;
  isLoggedInUser?: boolean;

  constructor(
    public navService: NavigationService,
    private router: Router,
    public userService: UserService,
    private firestoreService: FirestoreService,
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private currentDataService: CurrentDataService) { }

  ngOnInit(): void {
    this.route.params.subscribe((params: any) => this.getUser(params.id));
    this.subscribeThreadbarInit();
  }

  subscribeThreadbarInit() {
    this.navService.threadBarIsInit.subscribe(isLoaded => {
      if (isLoaded === true) this.navService.threadBar.open();
    });
  }

  getUser(uid: string) {
    this.currentDataService.usersAreLoaded$.subscribe(isLoaded => {
      if (isLoaded === true) {
        this.user = this.currentDataService.users.find((user: any) => user.id === uid)!;
        this.isLoggedInUser = this.checkIsLoggedInUser(this.user);
        this.userActive = this.userService.userState(this.user);
      }
    });
  }

  checkIsLoggedInUser(user: User) {
    if (this.userService.currentUser.id === user.id) return true;
    return false;
  }

  openAccountSettings(): void {
    this.dialog.open(ReauthenticateComponent);
  }

  openProfileSettings(): void {
    this.dialog.open(ProfileSettingsComponent);
  }

  closeThread() {
    this.navService.threadBar.close();
    this.router.navigate([{ outlets: { right: null } }], { relativeTo: this.route.parent });
  }

  navigateToRoute(userId: string) {
    const channelsWithUser = this.currentDataService.getPrivates().filter((channel: Channel) => {
      return channel.users.includes(userId) || (channel.users.length === 1 && channel.users[0] === userId);
    });
    console.log(channelsWithUser);
    console.log(userId);
    console.log(channelsWithUser.length);
    let desiredPrivate;
    if (channelsWithUser.length > 0) {
      // Conversation exists
      desiredPrivate = channelsWithUser[0];
      this.navigateToChannel(desiredPrivate.channelId);
    } else {
      // Conversation doesn't exist, create a new one

      const newChannel: Channel = {
        channelId: '',
        channelName: '',
        users: [this.user.id, userId],
        topic: '',
        description: '',
        creationDate: new Date(),
        creator: '',
        locked: true,
        category: 'private',
        toJson() {
          return {
            channelId: this.channelId,
            channelName: this.channelName,
            users: this.users,
            topic: this.topic,
            description: this.description,
            creationDate: this.creationDate,
            creator: this.creator,
            locked: this.locked,
            category: this.category
          };
        }
      };

      const channelId = this.firestoreService.add(newChannel).then((channelId) => {
        newChannel.channelId = channelId;
        this.currentDataService.setPrivates([...this.currentDataService.getPrivates(), newChannel]); // Update the list of private channels
        desiredPrivate = newChannel;
        this.navigateToChannel(channelId);
      });
      console.log(channelId);
      return; // Exit the function after adding the new channel

    }
  }
  navigateToChannel(channelId: string) {
    this.router.navigate(['/client', channelId]);

  }
}
