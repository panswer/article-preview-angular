import { Component, Input } from '@angular/core';
import { AvatarComponent } from '../../molecules/avatar/avatar.component';
import { TextComponent } from '../../atoms/text/text.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { AtomTextType } from '../../../enums/atom-text-type';
import { ButtonComponent } from '../../atoms/button/button.component';
import { AtomButtonType } from '../../../enums/atom-button-type';
import { CommonModule } from '@angular/common';
import { IconType } from '../../../enums/icon-type';

@Component({
  selector: 'app-card-user',
  imports: [AvatarComponent, TextComponent, IconComponent, ButtonComponent, CommonModule],
  templateUrl: './card-user.component.html',
  styleUrl: './card-user.component.scss'
})
export class CardUserComponent {
  @Input({ required: true }) name = '';
  @Input({ required: true }) avatar = '';
  @Input({ required: true }) createdAt = '';

  textNameType = AtomTextType.STRONG;
  textCreatedAtType = AtomTextType.REGULAR;
  textUpperCase = AtomTextType.UPPER_TEXT;

  shareBtnType = AtomButtonType.CIRCLE_1;
  shareBtn = {
    type1: AtomButtonType.CIRCLE_1,
    type2: AtomButtonType.CIRCLE_2,
  }
  status = "no-show-share";

  icons = {
    share: IconType.SHARE,
    facebook: IconType.FACEBOOK,
    twitter: IconType.TWITTER,
    pinterest: IconType.PINTEREST,
  }

  showShareOptions() {
    console.log(this.status);
    
    if (this.status === 'no-show-share') {
      this.status = "show-share";
      this.shareBtnType = AtomButtonType.CIRCLE_2;
      return;
    }

    this.status = "no-show-share";
    this.shareBtnType = AtomButtonType.CIRCLE_1;
  }
}
