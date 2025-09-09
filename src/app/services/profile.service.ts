import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfilePreview } from '../interfaces/profile-preview';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private readonly api = inject(HttpClient);

  getPreview(id: string): Observable<ProfilePreview> {
    const path = `/api/profile/preview/${id}.json`;

    return this
      .api
      .get<ProfilePreview>(path);
  }
}
