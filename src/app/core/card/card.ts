import { Component, input, output } from '@angular/core';
import { Conference } from '../../Models/Conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-card',
  imports: [CommonModule, FormsModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  conf=input.required<Conference>()
  likerFromCard=output<number>()
  addToFavoritesFromCard=output<Conference>()
}
