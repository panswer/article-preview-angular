import { NgOptimizedImage } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-picture',
  imports: [NgOptimizedImage],
  templateUrl: './picture.component.html',
  styleUrl: './picture.component.scss'
})
export class PictureComponent implements OnInit {
  @Input({ required: true }) imgSrc = "";

  ngOnInit(): void {
    console.log(this.imgSrc);
  }
}
