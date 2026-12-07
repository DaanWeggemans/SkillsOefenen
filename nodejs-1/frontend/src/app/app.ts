import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';

export interface ApiResult<TValue> {
    message: string | null;
    value: TValue | null;
    succeeded: boolean;
}

@Component({
    imports: [FormRoot, FormField],
    selector: 'app-root',
    styleUrl: './app.css',
    templateUrl: './app.html',
})
export class App implements OnInit {
    private readonly http = inject(HttpClient);

    public aanvragen = signal<any[]>([]);

    public formulierError = signal<string>("");
    public formulierSuccess = signal<string>("");
    public formulierValue = signal<{ name: string, email: string, message: string }>({
        name: "",
        email: "",
        message: ""
    });
    public formulier = form(this.formulierValue, { submission: { action: async () => this.verstuurAanvraag() } });

    public loginError = signal<string>("");
    public loggedIn = signal<boolean>(false);
    public loginValue = signal<{ username: string, password: string }>({
        username: "",
        password: ""
    });
    public login = form(this.loginValue, { submission: { action: async () => this.inloggen() } });

    public apparaten = signal<any[]>([]);
    public filterStatus = signal<"alles" | "beschikbaar" | "uitgeleend">("alles");

    public ngOnInit() {
        this.laadAanvragen();
        this.laadApparaten();
    }

    public laadAanvragen() {
        this.http.get<ApiResult<any[]>>(`${environment.apiBaseUrl}/aanvragen`).subscribe({
            next: (result) => {
                if (!result.succeeded || !result.value)
                    return;

                this.aanvragen.set(result.value);
            }
        });
    }

    public verstuurAanvraag() {
        this.formulierError.set("");
        this.formulierSuccess.set("");

        this.http.post<ApiResult<any>>(`${environment.apiBaseUrl}/aanvragen`, this.formulierValue()).subscribe({
            next: (result) => {
                if (!result.succeeded || !result.value)
                    return;

                this.formulierSuccess.set("Aanvraag successvol opgeslagen!");
                this.formulierValue.set({ name: "", email: "", message: "" });
                this.laadAanvragen();
            },
            error: (error) => {
                this.formulierError.set(error.error.message || "Er ging iets mis bij het versturen.")
            }
        });
    }

    public inloggen() {
        this.loginError.set("");

        this.http.post<ApiResult<any>>(`${environment.apiBaseUrl}/login`, this.loginValue()).subscribe({
            next: (result) => {
                if (!result.succeeded || !result.value)
                    return;

                this.loggedIn.set(true);
                this.loginValue.set({ username: "", password: "" });
            },
            error: (error) => {
                this.loginError.set(error.error.message || "Inloggen mislukt.");
            }
        });
    }

    public uitloggen() {
        this.loggedIn.set(false);
    }

    public laadApparaten() {
        this.http.get<ApiResult<any[]>>(`${environment.apiBaseUrl}/apparaten`).subscribe({
            next: (result) => {
                if (!result.succeeded || !result.value)
                    return;
                
                this.apparaten.set(result.value);
            }
        });
    }

    public gefilterdeApparaten = computed(() => {
        const status = this.filterStatus();
        const apparaten = this.apparaten();
        if (status === "alles")
            return apparaten;

        return apparaten.filter(x => x.status === status);
    });

    public leenUit(apparaat: any) {
        const lener = prompt(`Aan wie wordt "${apparaat.naam}" uitgeleend?`);
        if (!lener || !lener.trim())
            return;

        this.http.put<ApiResult<any>>(`${environment.apiBaseUrl}/apparaten/${apparaat.id}`, {
            status: 'uitgeleend',
            lent_to: lener.trim()
        }).subscribe(() => this.laadApparaten());
    }

    public retourneer(apparaat: any) {
        this.http.put<ApiResult<any>>(`${environment.apiBaseUrl}/apparaten/${apparaat.id}`, {
            status: 'beschikbaar',
            lent_to: null
        }).subscribe(() => this.laadApparaten());
    }
}
