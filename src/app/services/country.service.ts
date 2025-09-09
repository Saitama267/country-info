import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Country {
  name: string;
  countryCode: string;
}

export interface PublicHoliday {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
  fixed: boolean;
  global: boolean;
  counties?: string[] | null;
  launchYear?: number | null;
  types: string[];
}

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private readonly baseUrl = environment.nagerApiBase;

  constructor(private http: HttpClient) {}

  getAvailableCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/AvailableCountries`);
  }

  getPublicHolidays(year: number, countryCode: string): Observable<PublicHoliday[]> {
    return this.http.get<PublicHoliday[]>(`${this.baseUrl}/PublicHolidays/${year}/${countryCode}`);
  }

  getNextPublicHolidays(countryCode: string): Observable<PublicHoliday[]> {
    return this.http.get<PublicHoliday[]>(`${this.baseUrl}/NextPublicHolidays/${countryCode}`);
  }

  getNextPublicHolidaysWorldwide(): Observable<PublicHoliday[]> {
    return this.http.get<PublicHoliday[]>(`${this.baseUrl}/NextPublicHolidaysWorldwide`);
  }
}
