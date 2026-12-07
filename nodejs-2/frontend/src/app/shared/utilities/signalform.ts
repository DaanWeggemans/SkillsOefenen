import { signal, WritableSignal } from "@angular/core";
import { FieldTree, form } from "@angular/forms/signals";

export class SignalForm<TValue = unknown> {
    public errors = signal<{ key: keyof TValue, error: string }[]>([]);
    public form: FieldTree<TValue, string | number, "writable">;
    public value: WritableSignal<TValue>;

    constructor(initialValue: TValue, action: (field: FieldTree<TValue, string | number, "writable">, detail: {
        root: FieldTree<TValue, string | number, "writable">;
        submitted: FieldTree<unknown, string | number, "writable">;
    }) => unknown) {
        this.value = signal<TValue>(initialValue);

        this.form = form(this.value, {
            submission: {
                action: async (field, detail) => {
                    this.errors.set([]);
                    await action(field, detail);
                    return undefined;
                }
            }
        });
    }

    public setError(key: keyof TValue, error: string) {
        if (this.errors().some(x => x.key === key && x.error === error))
            return;

        this.errors.update(x => [...x, { key, error }]);
    }
}

export function signalForm<TValue = unknown>(initialValue: TValue, action: (field: FieldTree<TValue, string | number, "writable">, detail: {
    root: FieldTree<TValue, string | number, "writable">;
    submitted: FieldTree<unknown, string | number, "writable">;
}) => unknown) {
    return new SignalForm(initialValue, action);
}