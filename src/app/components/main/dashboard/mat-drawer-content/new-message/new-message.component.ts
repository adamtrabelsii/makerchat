import { Component, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { Channel } from 'src/app/models/channel.class';
import { User } from 'src/app/models/user.class';
import { BrowserService } from 'src/app/service/browser/browser.service';
import { CurrentDataService } from 'src/app/service/current-data/current-data.service';
import { FirestoreService } from 'src/app/service/firebase/firestore/firestore.service';
import { NavigationService } from 'src/app/service/navigation/navigation.service';
import { PushupMessageService } from 'src/app/service/pushup-message/pushup-message.service';
import { UserService } from 'src/app/service/user/user.service';
import { ChannelBarComponent } from '../channel-bar/channel-bar.component';
import { AuthService } from 'src/app/service/firebase/auth/auth.service';

@Component({
  selector: 'app-new-message',
  templateUrl: './new-message.component.html',
  styleUrls: ['./new-message.component.scss']
})
export class NewMessageComponent {
  collPath: string = '';
  usersToChat: User[] = [];
  allUsers: User[] = [];
  mymodel: any;
  searchUsers = '';
  leftSideBar: boolean = false;
  currentUserId: string = '';
  privates: Channel[] = [];
  isUserSelected: boolean = false;
  constructor(public firestoreService: FirestoreService, private router: Router, private currentDataService: CurrentDataService, private pushupMessage: PushupMessageService, private navService: NavigationService, private user: UserService) { }

  ngOnInit() {
    this.currentDataService.setChatUsers([]);
    this.currentUserId = this.user.getUid();
    this.currentDataService.usersAreLoaded$.subscribe((areLoaded) => {
      if (areLoaded) {
        this.allUsers = this.currentDataService.users;
      }
    });
  }

  deleteUserToChat(user: User) {
    const foundIndex = this.usersToChat.indexOf(user);
    this.usersToChat.splice(foundIndex, 1);
    this.currentDataService.setChatUsers(this.usersToChat);
  }

  async valuechange(newValue: any) {
    this.searchUsers = newValue;
  }

  addUser(user: User, input: HTMLInputElement) {
    if (!this.usersToChat.includes(user))
      this.validateUser(user, input);
    else
      this.pushupMessage.openPushupMessage('error', 'User is already in the chat');
  }


  toggleLeftSidebar() {
    this.leftSideBar = !this.leftSideBar;
    this.navService.workspaceBar.toggle();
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
        users: [this.user.currentUser.id, userId],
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
    this.isUserSelected = true;
    this.mymodel = null;
    this.searchUsers = '';
  }




  isChatWithMeAndOthers(user: User) {
    return this.usersToChat.length > 0 && user.id === this.currentUserId;
  }

  validateUser(user: User, input: HTMLInputElement) {
    if (this.isChatWithMeAndOthers(user))
      this.pushupMessage.openPushupMessage('error', 'Unfortunately, you cannot talk with someone and yourself');
    else
      this.addValidUser(user, input);
  }

  addValidUser(user: User, input: HTMLInputElement) {
    this.usersToChat.push(user);
    this.currentDataService.setChatUsers(this.usersToChat);
    input.value = '';
    this.searchUsers = '';
  }

}
