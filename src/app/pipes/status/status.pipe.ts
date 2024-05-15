import { Pipe, PipeTransform } from '@angular/core';
import { User } from 'src/app/models/user.class';
import { CurrentDataService } from 'src/app/service/current-data/current-data.service';

@Pipe({
  name: 'status'
})
export class StatusPipe implements PipeTransform {





  constructor(private currentData: CurrentDataService) { }


  transform(userId: string | string[]): string {
    if (!this.currentData.usersAreLoaded)
      return 'Member';
    if (typeof userId == 'string')
      return this.convertUidString(userId);
    else
      return this.convertUidArray(userId);
  }

  convertUidString(userId: string) {
    let j = this.currentData.users.findIndex((user: User) => (user.id === userId));
    if (j == -1) {
      return 'No status';
    }
    return this.currentData.users[j].status;
  }

  convertUidArray(userIds: string[]) {
    let statuss: string[] = [];
    userIds.forEach(uid => {
      let j = this.currentData.users.findIndex((user: User) => (user.id === uid));
      statuss.push(this.currentData.users[j].status);
    });
    return statuss.join(', ');
  }

}


