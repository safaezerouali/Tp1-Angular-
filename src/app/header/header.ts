import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  title = 'TP Angular';
  canDelete = false;

  rename() {
    this.title = 'Mes taches';
    this.canDelete = true;
  }

  delete() {
    this.title = '';
    this.canDelete = false;
  }
}