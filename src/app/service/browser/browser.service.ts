import { Injectable, Renderer2 } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BrowserService {

  constructor(private renderer: Renderer2) { }


  reloadPage() {
    this.renderer.setProperty(window, 'location.href', '/'); // Reload the page
  }


}
