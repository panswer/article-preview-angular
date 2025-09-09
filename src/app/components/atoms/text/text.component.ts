import { Component, Input } from '@angular/core';
import { AtomTextType } from '../../../enums/atom-text-type';

@Component({
  selector: 'app-text',
  imports: [],
  templateUrl: './text.component.html',
  styleUrl: './text.component.scss'
})
export class TextComponent {
  @Input() type = AtomTextType.REGULAR;
}
