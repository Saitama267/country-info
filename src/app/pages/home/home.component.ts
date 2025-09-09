import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { CountryService, Country } from 'src/app/services/country.service';
import { debounceTime, map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  search = new FormControl<string>('');
  countries: Country[] = [];
  filtered: Country[] = [];
  randomThree: Country[] = [];

  constructor(private cs: CountryService) {}

  ngOnInit(): void {
    this.cs.getAvailableCountries().subscribe(list => {
      this.countries = list.sort((a,b) => a.name.localeCompare(b.name));
      this.filtered = this.countries.slice(0, 10);
      this.pickRandomThree();
    });

    this.search.valueChanges.pipe(
      debounceTime(200),
      startWith(''),
      map((q: string | null) => (q ?? '').toLowerCase())
    ).subscribe(term => {
      this.filtered = this.countries
      .filter(c => c.name.toLowerCase().includes(term))
      .slice(0, 10);
    });
  }

  pickRandomThree() {
    const arr = [...this.countries];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.randomThree = arr.slice(0, 3);
  }
}
