import { Component, Input, OnInit } from '@angular/core';
import { CountryService, PublicHoliday } from 'src/app/services/country.service';

@Component({
  selector: 'app-random-country',
  templateUrl: './random-country.component.html'
})
export class RandomCountryComponent implements OnInit {
  @Input() code!: string;
  nextHoliday?: PublicHoliday;

  constructor(private cs: CountryService) {}

  ngOnInit(): void {
    if (this.code) {
      this.cs.getNextPublicHolidays(this.code).subscribe(h => {
        this.nextHoliday = h.length ? h[0] : undefined;
      });
    }
  }
}
