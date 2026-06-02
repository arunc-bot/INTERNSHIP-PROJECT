import { Component } from '@angular/core';
import { Caoursel } from "../caoursel/caoursel";
import { Cards } from "../cards/cards";
import { RouterLink } from "@angular/router";
import { Footer } from "../footer/footer";


@Component({
  selector: 'app-home',
  imports: [Caoursel, Cards, RouterLink, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
