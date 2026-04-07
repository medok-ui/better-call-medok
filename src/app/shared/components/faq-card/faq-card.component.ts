import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { IFaqItem } from '../../interfaces/landing.interface';

@Component({
  selector: 'app-faq-card',
  imports: [],
  templateUrl: './faq-card.component.html',
  styleUrl: './faq-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqCardComponent {
  public faqItem = input.required<IFaqItem>();
  public isOpened = signal<boolean>(false);

  public onOpened(): void {
    this.isOpened.update((opened) => !opened);
  }
}
