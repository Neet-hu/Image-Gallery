import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {

  // Make sure this array exists and is typed
  images: string[] = [
    'assets/img1.jpg',
    'assets/img2.jpg',
    'assets/img3.jpg',
    'assets/img4.jpg',
    'assets/img5.jpg',
    'assets/img6.jpg',
    'assets/img7.jpg',
    'assets/img8.jpg',
    'assets/img9.jpg',
    'assets/img10.jpg'

  ];

  selectedImage: string | null = null;

  // Event handler: open modal
  openImage(img: string) {
    this.selectedImage = img;
  }

  // Close modal
  closeModal() {
    this.selectedImage = null;
  }
}
