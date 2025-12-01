import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlaskService } from './services/flask-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  profilo: any = {};
  foundPokemon: any = null;
  searching = false;

  constructor(private flaskService: FlaskService) {}

  ngOnInit(): void {
    this.flaskService.getProfilo().subscribe((dati) => {
      this.profilo = dati;
      console.log("dati arrivati: ", this.profilo)
    })

    // Demo: search for Pikachu and save the result in `foundPokemon`
    this.flaskService.getPokemon('Pikachu').subscribe({
      next: (p) => {
        this.foundPokemon = p;
        console.log('found pokemon:', p);
      },
      error: (err) => console.error('error searching pokemon:', err)
    });
  }

  searchPokemon(name: string) {
    const n = (name || '').toString().trim();
    if (!n) {
      this.foundPokemon = null;
      return;
    }
    this.searching = true;
    this.flaskService.getPokemon(n).subscribe({
      next: (p) => {
        this.foundPokemon = p;
        this.searching = false;
      },
      error: (err) => {
        console.error('error searching pokemon:', err);
        this.foundPokemon = null;
        this.searching = false;
      }
    });
  }
}
