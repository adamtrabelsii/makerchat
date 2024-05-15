import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import Peer, { MediaConnection } from 'peerjs';
import { FirestoreService } from '../service/firebase/firestore/firestore.service';
import { CurrentDataService } from '../service/current-data/current-data.service';
import { UserService } from '../service/user/user.service';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-call',
  templateUrl: './call.component.html',
  styleUrls: ['./call.component.scss']
})
export class CallComponent implements OnInit {
  private peer: Peer;
  peerIdShare: string = '';
  peerId: string = '';
  currentPeer: MediaConnection | null = null;
  partnerPeerId: string = '';
  private lazyStream: MediaStream | null = null;
  private peerList: string[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private user: UserService,
    private dialogref: DialogRef
  ) {
    this.peer = new Peer(this.user.getUid());
    console.log('peer: ', this.peer.id);
    // Use the user ID as the Peer ID
  }

  ngOnInit(): void {
    this.peer.on('open', (id) => {
      this.peerId = id;
      this.createURLToConnect(id);
      this.partnerPeerId = this.data.messagePartnerId;
      console.log('partner: ', this.partnerPeerId);
      this.callPeer(this.partnerPeerId); // Initiate the call immediately
    });

    this.peer.on('call', (call) => {
      navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      }).then((stream) => {
        this.lazyStream = stream;

        call.answer(stream);
        call.on('stream', (remoteStream) => {
          if (!this.peerList.includes(call.peer)) {
            if (call.peer === this.peer.id) {
              this.streamLocalVideo(stream);
            } else {
              this.streamRemoteVideo(remoteStream);
              this.currentPeer = call;
              this.peerList.push(call.peer);
            }
          }
        });
      }).catch(err => {
        console.log(err + ' Unable to get media');
      });
    });
  }

  private createURLToConnect(id: string): void {
    // Implement the logic to create the URL to connect
    // For example: You can use the ID to generate a URL for sharing
    this.peerIdShare = `https://example.com/call/${id}`;
  }

  private streamRemoteVideo(stream: MediaStream): void {
    const video = document.createElement('video');
    video.classList.add('video');
    video.srcObject = stream;
    video.play();

    document.getElementById('remote-video')!.append(video);
  }

  private streamLocalVideo(stream: MediaStream): void {
    const video = document.createElement('video');
    video.classList.add('video');
    video.srcObject = stream;
    video.play();

    document.getElementById('local-video')!.append(video);
  }

  private callPeer(id: string): void {
    navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    }).then((stream) => {
      this.lazyStream = stream;

      const call = this.peer.call(id, stream);
      call.on('stream', (remoteStream) => {
        if (!this.peerList.includes(call.peer)) {
          if (call.peer === this.peer.id) {
            this.streamLocalVideo(stream);
          } else {
            this.streamRemoteVideo(remoteStream);
            this.currentPeer = call;
            this.peerList.push(call.peer);
          }
        }
      });
    }).catch(err => {
      console.log(err + ' Unable to connect');
    });
  }

  screenShare(): void {
    this.shareScreen();
  }

  private shareScreen(): void {
    navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: {
        echoCancellation: true,
        noiseSuppression: true
      }
    }).then(stream => {
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.onended = () => {
        this.stopScreenShare();
      };

      const sender = this.currentPeer?.peerConnection.getSenders().find(s => s.track?.kind === videoTrack.kind);
      if (sender) {
        sender.replaceTrack(videoTrack);
      }
    }).catch(err => {
      console.log('Unable to get display media ' + err);
    });
  }

  private stopScreenShare(): void {
    const videoTrack = this.lazyStream?.getVideoTracks()[0];
    const sender = this.currentPeer?.peerConnection.getSenders().find(s => s.track?.kind === videoTrack!.kind);
    if (videoTrack && sender) {
      sender.replaceTrack(videoTrack);
    }
  }
  endCall(): void {
    this.disconnectMedia;
    this.stopScreenShare();
    this.removeVideoElements();
    this.currentPeer?.close();
    this.dialogref.close();
  }
  private removeVideoElements(): void {
    const remoteVideoElement = document.getElementById('remote-video');
    const localVideoElement = document.getElementById('local-video');

    if (remoteVideoElement) {
      while (remoteVideoElement.firstChild) {
        remoteVideoElement.firstChild.remove();
      }
    }

    if (localVideoElement) {
      while (localVideoElement.firstChild) {
        localVideoElement.firstChild.remove();
      }
    }
  }
  private disconnectMedia(): void {
    if (this.lazyStream) {
      this.lazyStream.getTracks().forEach((track) => {
        track.stop(); // Stop the camera and voice tracks
      });
    }
  }

  ngOnDestroy(): void {
    this.currentPeer?.close(); // Close the call connection
  }
}
