import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FAQ_ITEMS } from '../../core/constants/landing.data';
import { FaqCardComponent } from '../../shared/components/faq-card/faq-card.component';
import { IFaqItem } from '../../shared/interfaces/landing.interface';

@Component({
  selector: 'app-faq',
  imports: [FaqCardComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqComponent {
  public faqItems = signal<IFaqItem[]>(FAQ_ITEMS);
}
