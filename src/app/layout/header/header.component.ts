import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_INFO } from '../../core/constants/contact.constants';
import { NAV_LINKS } from '../../core/constants/landing.data';
import { IContactData, INavLink } from '../../shared/interfaces/landing.interface';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  public navLinks = signal<INavLink[]>(NAV_LINKS);
  public contacts = signal<IContactData>(CONTACT_INFO);
}
