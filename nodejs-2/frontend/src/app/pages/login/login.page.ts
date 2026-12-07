import { ValidationMessage } from '../../components/validation-message/validation-message.component';
import { LoginRequest } from '../../shared/clients/requests/auth.requests';
import { signalForm } from '../../shared/utilities/signalform';
import { AuthClient } from '../../shared/clients/auth.client';
import { FormField, FormRoot } from '@angular/forms/signals';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    imports: [FormRoot, FormField, ValidationMessage],
    standalone: true,
    selector: 'app-login.page',
    styleUrl: './login.page.css',
    templateUrl: './login.page.html',
})
export class LoginPage {
    private readonly authClient = inject(AuthClient);
    private readonly router = inject(Router);

    public request = signalForm<LoginRequest>({
        email: "",
        password: ""
    }, async () => await this.login());

    public async login() {
        const result = await this.authClient.login(this.request.value());
        if (!result.succeeded) {
            for (const error of result.error)
                this.request.setError(error.key, error.error);

            return;
        }

        this.router.navigate(["/"]);
    }
}
