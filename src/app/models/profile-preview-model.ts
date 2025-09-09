import { ProfilePreview } from "../interfaces/profile-preview";

export class ProfilePreviewModel implements ProfilePreview {
    avatar: string;
    createdAt: string;
    description: string;
    id: string;
    name: string;
    picture: string;
    title: string;

    constructor(profilePreview: ProfilePreview) {
        this.avatar = profilePreview.avatar;
        this.createdAt = profilePreview.createdAt;
        this.description = profilePreview.description;
        this.id = profilePreview.id;
        this.name = profilePreview.name;
        this.picture = profilePreview.picture;
        this.title = profilePreview.title;
    }
}
