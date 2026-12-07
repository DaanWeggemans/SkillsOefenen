import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    req = req.clone({
        credentials: 'include'
    });

    return next(req);
};
