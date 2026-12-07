import { inject, Injectable, InjectionToken } from "@angular/core";
import { catchError, firstValueFrom, of } from "rxjs";
import { Result } from "./responses/base.responses";
import { HttpClient } from "@angular/common/http";

export const API_BASE_URL = new InjectionToken<string>("");

@Injectable({ providedIn: "root" })
export class BaseClient {
    protected readonly apiBaseUrl = inject(API_BASE_URL);
    protected readonly http = inject(HttpClient);

    public async get<TValue = null>(url: string) {
        const result$ = this.http.get(`${this.apiBaseUrl}${url}`).pipe(
            catchError((error) => of(error.error))
        );

        return await firstValueFrom(result$) as Result<TValue>;
    }

    public async post<TValue = null>(url: string, request: any) {
        const result$ = this.http.post(`${this.apiBaseUrl}${url}`, request).pipe(
            catchError((error) => of(error.error))
        );
        
        return await firstValueFrom(result$) as Result<TValue>;
    }
}