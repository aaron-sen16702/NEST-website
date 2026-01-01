// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { DataEngineeringComponent } from './pages/data-engineering/data-engineering';
import { GisComponent } from './pages/gis/gis';
import { CyberComponent } from './pages/cyber/cyber';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'data-engineering', component: DataEngineeringComponent },
  { path: 'gis', component: GisComponent },
  { path: 'cybersecurity', component: CyberComponent },
];
