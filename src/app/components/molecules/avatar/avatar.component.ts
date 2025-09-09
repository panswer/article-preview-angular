import { Component, Input } from '@angular/core';
import { PictureComponent } from '../../atoms/picture/picture.component';

@Component({
  selector: 'app-avatar',
  imports: [PictureComponent],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss'
})
export class AvatarComponent {
  @Input({ required: true }) imgSrc = "";
}
