import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ITestimonialItem } from '../../interfaces/landing.interface';

@Component({
  selector: 'app-testimonial-card',
  imports: [],
  templateUrl: './testimonial-card.component.html',
  styleUrl: './testimonial-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialCardComponent {
  public testimonial = input.required<ITestimonialItem>();
}
