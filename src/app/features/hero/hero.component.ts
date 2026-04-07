import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CONTACT_INFO } from '../../core/constants/contact.constants';
import { IContactData } from '../../shared/interfaces/landing.interface';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  public readonly contacts = signal<IContactData>(CONTACT_INFO);
}
