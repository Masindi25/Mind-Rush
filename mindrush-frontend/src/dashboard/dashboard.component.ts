import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  quizzes = [
    { title: 'General Knowledge #1', description: '15 questions · Mixed topics' },
    { title: 'Tech & Coding', description: '10 questions · JavaScript, HTML, CSS' },
    { title: 'World History', description: '12 questions · Ancient to Modern' },
  ];
}


