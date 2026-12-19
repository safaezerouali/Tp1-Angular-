import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  email = signal<string>('');

  nom: string = '';

  submit() {
    console.log('Email :', this.email());
    console.log('Nom :', this.nom);
  }

  reset() {
    this.email.set('');
    this.nom = '';
  }
}