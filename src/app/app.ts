import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./layout/header/header.component";
import { HeroComponent } from "./features/hero/hero.component";
import { AboutComponent } from "./features/about/about.component";
import { PracticeAreasComponent } from "./features/practice-areas/practice-areas.component";
import { TestimonialsComponent } from "./features/testimonials/testimonials.component";
import { FaqComponent } from "./features/faq/faq.component";
import { FooterComponent } from "./layout/footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, HeroComponent, AboutComponent, PracticeAreasComponent, TestimonialsComponent, FaqComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('better-call-medok');
}
