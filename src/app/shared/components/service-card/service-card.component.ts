import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IServiceItem } from '../../interfaces/landing.interface';

@Component({
  selector: 'app-service-card',
  imports: [],
  templateUrl: './service-card.component.html',
  styleUrl: './service-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceCardComponent {
  public data = input.required<IServiceItem>();
}
