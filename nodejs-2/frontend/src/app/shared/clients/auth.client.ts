import { LoginRequest, RegisterRequest } from "./requests/auth.requests";
import { Injectable } from "@angular/core";
import { BaseClient } from "./base.client";

@Injectable({ providedIn: "root" })
export class AuthClient extends BaseClient {
    public async login(request: LoginRequest) {
        return await this.post("/auth/login", request);
    }
    
    public async register(request: RegisterRequest) {
        return await this.post("/auth/register", request);
    }

    public async validate() {
        return await this.get<unknown>("/auth/validate");
    }
}