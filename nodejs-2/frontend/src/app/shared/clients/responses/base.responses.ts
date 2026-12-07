export type Result<TValue = null> = {
    value: TValue;
    error: { key: keyof TValue, error: string }[];
    succeeded: true;
} | {
    value: TValue | null;
    error: { key: keyof TValue, error: string }[];
    succeeded: false;
};