import { ValidationMessage } from '../../components/validation-message/validation-message.component';
import { RegisterRequest } from '../../shared/clients/requests/auth.requests';
import { signalForm } from '../../shared/utilities/signalform';
import { AuthClient } from '../../shared/clients/auth.client';
import { Component, inject } from '@angular/core';
import { FormRoot, FormField } from '@angular/forms/signals';
import { Router } from '@angular/router';

@Component({
    imports: [FormRoot, FormField, ValidationMessage],
    standalone: true,
    selector: 'app-register-page',
    styleUrl: './register.page.css',
    templateUrl: './register.page.html',
})
export class RegisterPage {
    private readonly authClient = inject(AuthClient);
    private readonly router = inject(Router);

    public request = signalForm<RegisterRequest>({
        username: "",
        email: "",
        password: ""
    }, async () => await this.register());

    public async register() {
        const result = await this.authClient.register(this.request.value());
        if (!result.succeeded) {
            for (const error of result.error)
                this.request.setError(error.key, error.error);

            return;
        }

        this.router.navigate(["/"]);
    }
}
