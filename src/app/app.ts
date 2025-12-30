import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Entete } from './entete/entete';
import {Main} from './main/main';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Entete,CommonModule,Main],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('cv_bootstrap');
}
