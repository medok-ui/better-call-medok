import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_INFO } from '../../core/constants/contact.constants';
import { IContactData } from '../../shared/interfaces/landing.interface';

@Component({
  selector: 'app-footer',
  imports: [ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  public contacts = signal<IContactData>(CONTACT_INFO);
  public isSubmitted = signal<boolean>(false);
  public form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.pattern('[a-z]*')]),
    situation: new FormControl('', [
      Validators.required,
      Validators.pattern('[a-z ]*'),
      Validators.minLength(60),
    ]),
  });

  public onSubmit(): void {
    if (this.form.valid) {
      this.isSubmitted.set(true);
      return this.form.reset();
    }
  }
}
