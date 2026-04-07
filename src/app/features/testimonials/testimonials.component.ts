import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TESTIMONIALS } from '../../core/constants/landing.data';
import { TestimonialCardComponent } from '../../shared/components/testimonial-card/testimonial-card.component';
import { ITestimonialItem } from '../../shared/interfaces/landing.interface';

@Component({
  selector: 'app-testimonials',
  imports: [TestimonialCardComponent],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialsComponent {
  public readonly testimonials = signal<ITestimonialItem[]>(TESTIMONIALS);
}
