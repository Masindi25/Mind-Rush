import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  slides = [
    {
      title: 'Lightning Rounds',
      text: 'Blitz through short, intense quizzes that test your instincts.'
    },
    {
      title: 'Compete with Friends',
      text: 'Challenge friends and climb the leaderboard in real time.'
    },
    {
      title: 'Master New Topics',
      text: 'Unlock categories and level up your knowledge week by week.'
    }
  ];

  activeIndex = 0;
  autoPlayIntervalId: any;

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    clearInterval(this.autoPlayIntervalId);
  }

  startAutoPlay() {
    this.autoPlayIntervalId = setInterval(() => this.next(), 5000);
  }

  next() {
    this.activeIndex = (this.activeIndex + 1) % this.slides.length;
  }

  prev() {
    this.activeIndex = (this.activeIndex - 1 + this.slides.length) % this.slides.length;
  }

  goTo(index: number) {
    this.activeIndex = index;
  }
}
