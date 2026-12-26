import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBar } from './head-bar/head-bar';

@Component({
  imports: [RouterOutlet, HeadBar],   // D-4 : head-bar dans le composant principal
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
