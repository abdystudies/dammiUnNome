import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class FlaskService {
  constructor(private http: HttpClient) {}
  
  getProfilo() {
    return this.http.get<any>("https://opulent-winner-974pg999pr7q2pg7g-5000.app.github.dev/profilo");
  }
  /**
   * Return observable of all pokemons (list) from the backend
   */
  getPokemons(): Observable<any[]> {
    return this.http.get<any[]>("http://localhost:5000/pokemons");
  }

  /**
   * Search a pokemon by `name` in the list returned from `/pokemons`.
   * The search checks `Name` (case-insensitive) in each object and returns the first match or null.
   */
  getPokemon(name: string): Observable<any | null> {
    return this.getPokemons().pipe(
      map((list) => {
        if (!Array.isArray(list)) return null;
        const n = (name || '').toString().toLowerCase().trim();
        if (!n) return null;
        // prefer exact match (case-insensitive), otherwise includes
        const exact = list.find((p) => p?.Name?.toString().toLowerCase() === n);
        if (exact) return exact;
        const partial = list.find((p) => p?.Name?.toString().toLowerCase().includes(n));
        return partial || null;
      })
    );
  }
}
