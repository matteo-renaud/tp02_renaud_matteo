import { Component, Input } from '@angular/core';
import { Pollution } from '../model/pollution';
import { Card } from 'primeng/card';
import { Image } from 'primeng/image';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-recapitulatif-pollution',
  imports: [Card, Image, DatePipe],
  templateUrl: './recapitulatif-pollution.html',
  styleUrl: './recapitulatif-pollution.css'
})
export class RecapitulatifPollution {

  @Input() pollution?:Pollution;

  imageBase64: string = '';

  ngOnInit(): void {
    const file = this.pollution?.image;
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imageBase64 = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
