import { Component, OnInit } from '@angular/core';
import { CardComponent } from '../../components/atoms/card/card.component';
import { PictureComponent } from '../../components/atoms/picture/picture.component';
import { ProfileService } from '../../services/profile.service';
import { ProfilePreviewModel } from '../../models/profile-preview-model';
import { CommonModule } from '@angular/common';
import { TitleComponent } from '../../components/atoms/title/title.component';
import { DescribeComponent } from '../../components/atoms/describe/describe.component';
import { CardUserComponent } from '../../components/organisms/card-user/card-user.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, CardComponent, PictureComponent, TitleComponent, DescribeComponent, CardUserComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  profilePreview: ProfilePreviewModel | undefined;

  constructor(
    private readonly profileService: ProfileService,
  ) { }

  ngOnInit(): void {
    this.getPreview();
  }

  getPreview() {
    this
      .profileService
      .getPreview('1')
      .subscribe(res => {
        this.profilePreview = new ProfilePreviewModel(res);
      })
  }
}
