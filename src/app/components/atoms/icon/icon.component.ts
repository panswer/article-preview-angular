import { Component, Input } from '@angular/core';
import { IconType } from '../../../enums/icon-type';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss'
})
export class IconComponent {
  @Input() icon = IconType.SHARE;
}
