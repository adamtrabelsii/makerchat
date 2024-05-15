import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyMakerChatComponent } from './why-maker-chat.component';

describe('WhyMakerChatComponent', () => {
  let component: WhyMakerChatComponent;
  let fixture: ComponentFixture<WhyMakerChatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WhyMakerChatComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhyMakerChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
