import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CountryService, PublicHoliday } from 'src/app/services/country.service';

@Component({
  selector: 'app-country',
  templateUrl: './country.component.html'
})
export class CountryComponent implements OnInit {
  code!: string;
  holidays: PublicHoliday[] = [];
  currentYear: number = new Date().getFullYear();

  years: number[] = Array.from({ length: 11 }, (_, i) => 2020 + i);

  constructor(private route: ActivatedRoute, private cs: CountryService) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.code = params.get('code')!;
      this.loadHolidays(this.currentYear);
    });
  }

  loadHolidays(year: number) {
    this.currentYear = year;
    this.cs.getPublicHolidays(year, this.code).subscribe(list => {
      this.holidays = list;
    });
  }
}
