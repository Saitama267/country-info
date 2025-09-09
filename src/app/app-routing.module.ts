import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CountryComponent } from './pages/country/country.component';

const routes: Routes = [
  { path: '', component: HomeComponent },              
  { path: 'country/:code', component: CountryComponent }, 
  { path: '**', redirectTo: '' }                     
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
