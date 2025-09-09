import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AtomButtonType } from '../../../enums/atom-button-type';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  @Input() type = AtomButtonType.CIRCLE_1;
  @Output() clickEvent = new EventEmitter();

  handlerClick(e: any) {
    this.clickEvent.emit(e);
  }
}
