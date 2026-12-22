import { Component, input, output } from '@angular/core';
import { GalleryImage } from '../../models/gallery-image';

@Component({
  selector: 'app-image-card',
  imports: [],
  templateUrl: './image-card.html',
  styleUrl: './image-card.css',
})
export class ImageCard {
  readonly image = input.required<GalleryImage>();
  readonly selected = output<GalleryImage>();

  selectImage() : void {
    this.selected.emit(this.image());
  }
}
