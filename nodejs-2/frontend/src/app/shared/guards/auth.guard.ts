import { CanActivateFn, Router } from '@angular/router';
import { AuthClient } from '../clients/auth.client';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = async (route, state) => {
    const authClient = inject(AuthClient);
    const router = inject(Router);

    return (await authClient.validate()).succeeded || router.createUrlTree(["/login"]);
};
