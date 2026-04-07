import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SERVICES } from '../../core/constants/landing.data';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { IServiceItem } from '../../shared/interfaces/landing.interface';

@Component({
  selector: 'app-practice-areas',
  imports: [ServiceCardComponent],
  templateUrl: './practice-areas.component.html',
  styleUrl: './practice-areas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeAreasComponent {
  public services = signal<IServiceItem[]>(SERVICES);
}
