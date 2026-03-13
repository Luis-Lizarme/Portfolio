import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { FadeInDirective } from '../../directives/fade-in.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, FadeInDirective],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  contactEmail = 'Luislizarme00@gmail.com';
  isSending = false;
  submitMessage = '';
  submitError = '';

  formData = {
    name: '',
    email: '',
    message: '',
  };

  async submitForm(form: NgForm) {
    if (form.invalid || this.isSending) {
      return;
    }

    this.isSending = true;
    this.submitMessage = '';
    this.submitError = '';

    try {
      await emailjs.send(
        'service_su6qdlj',
        'template_z9d5a0a',
        {
          title: 'Contacto desde portafolio',
          name: this.formData.name.trim(),
          email: this.formData.email.trim(),
          message: this.formData.message.trim(),
        },
        'zW6_VhvahvANoWWmi',
      );

      this.submitMessage = 'Mensaje enviado correctamente.';
      form.resetForm();
    } catch (error) {
      this.submitError = 'No se pudo enviar el mensaje. Intenta nuevamente.';
    } finally {
      this.isSending = false;
    }
  }
}
