// src/app/navbar/navbar.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],         // needed so routerLink works
  templateUrl: './navbar.html',  // 👈 your existing file
})
export class NavbarComponent {}
