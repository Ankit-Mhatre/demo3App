import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-demo2',
  imports: [CommonModule, FormsModule],
  templateUrl: './demo2.html',
  styleUrl: './demo2.css',
})
export class Demo2 {
  card:any=[];

  cardsSection: any = [
    {id:1, title:'What went well', color:'orange',cards:[]},
    {id:2, title:'What can be improved', color:'blue',cards:[]},
    {id:3, title:'Start doing', color:'green',cards:[]},
    {id:4, title:'Action items', color:'purple',cards:[]},
  ]

  addCard(section: any) {
    const newId = 'card_' + Date.now();

    section.cards.push({
      id: newId,
      text: '',
      isEditing: true
    });

    setTimeout(() => {
      const element = document.getElementById(newId);
      if (element) {
        element.focus();
      }
    }, 0);
  }

  onEnter(card: any, section: any) {
    if (card.text.trim() === '') {
      const index = section.cards.indexOf(card);
      section.cards.splice(index, 1);
    } else {
      card.isEditing = false;
    }
  }
}
