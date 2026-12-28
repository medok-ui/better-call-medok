import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CONTACT_INFO } from '../../core/constants/contact.constants';
import { IContactData } from '../../shared/interfaces/landing.interface';

function trimmedRequired(control: AbstractControl): ValidationErrors | null {
  const value = typeof control.value === 'string' ? control.value.trim() : '';
  return value.length > 0 ? null : { required: true };
}

function trimmedMinLength(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    if (!value) {
      return null;
    }
    return value.length >= min
      ? null
      : { minlength: { requiredLength: min, actualLength: value.length } };
  };
}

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
    name: new FormControl('', {
      nonNullable: true,
      validators: [
        trimmedRequired,
        trimmedMinLength(2),
        Validators.maxLength(60),
        Validators.pattern(/^[\p{L}\d\s'"«»._-]+$/u),
      ],
    }),
    situation: new FormControl('', {
      nonNullable: true,
      validators: [trimmedRequired, trimmedMinLength(20), Validators.maxLength(2000)],
    }),
  });

  public get nameControl() {
    return this.form.controls.name;
  }

  public get situationControl() {
    return this.form.controls.situation;
  }

  public onInput(): void {
    if (this.isSubmitted()) {
      this.isSubmitted.set(false);
    }
  }

  public onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitted.set(true);
    this.form.reset();
  }
}
