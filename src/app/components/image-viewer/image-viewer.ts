import { Component, input, output, HostListener } from '@angular/core';
import { GalleryImage } from '../../models/gallery-image';
import { readonly } from '@angular/forms/signals';

@Component({
  selector: 'app-image-viewer',
  imports: [],
  templateUrl: './image-viewer.html',
  styleUrl: './image-viewer.css',
})
export class ImageViewer {

  readonly image = input.required<GalleryImage>();
  readonly closed = output<void>();
  readonly previous = output<void>();
  readonly next = output<void>();
  readonly canNavigate = input<boolean>(true);

  previousImage(): void{
    if(this.canNavigate()){
      this.previous.emit();
    }
  }

  nextImage(): void{
    if(this.canNavigate()){
      this.next.emit();
    }
  }

  close() : void{
    this.closed.emit();
  }

  @HostListener('document:keydown', ['$event'])
    handleKeyboard(event: Event): void {

      if(!(event instanceof KeyboardEvent)){
        return;
      }

      switch(event.key){
        case 'Escape':
          this.close();
          break;

        case 'ArrowLeft':
          event.preventDefault();
          this.previousImage();
          break;

        case 'ArrowRight':
          event.preventDefault();
          this.nextImage();
          break;
      }
    }
}

