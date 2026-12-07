module.exports = class Result {
    static ok({ value, message }) {
        return {
            value: value ?? null,
            succeeded: true,
            message: message ?? null
        };
    }

    static fail({ message, value }) {
        return {
            value: value ?? null,
            succeeded: false,
            message: message ?? null
        };
    }
}