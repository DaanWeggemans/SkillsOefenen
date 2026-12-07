import { SignalForm } from '../../shared/utilities/signalform';
import { Component, computed, input } from '@angular/core';

@Component({
    imports: [],
    standalone: true,
    selector: 'validation-message',
    styleUrl: './validation-message.component.css',
    templateUrl: './validation-message.component.html',
})
export class ValidationMessage {
    public formRoot = input.required<SignalForm<any>>();
    public key = input.required<string>();

    public errors = computed(() => {
        return this.formRoot()
            .errors()
            .filter(x => String(x.key) === String(this.key()))
            .map(x => x.error);
    });
}
