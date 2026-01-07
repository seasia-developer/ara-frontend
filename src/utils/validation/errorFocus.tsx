export const focusFirstErrorField = (errors: any) => {
    const findFirstError = (errors: any, parentKey = ''): string | null => {
        for (const key in errors) {
            if (typeof errors[key] === 'string') {
                return parentKey ? `${parentKey}.${key}` : key;
            }
            if (typeof errors[key] === 'object' && errors[key] !== null) {
                const nestedError = findFirstError(
                    errors[key],
                    parentKey ? `${parentKey}.${key}` : key
                );
                if (nestedError) return nestedError;
            }
        }
        return null;
    };

    const convertToBracketNotation = (path: string): string => {
        return path.replace(/\.(\d+)/g, '[$1]');
    };

    const firstErrorField = findFirstError(errors);
    if (firstErrorField) {
        const bracketNotation = convertToBracketNotation(firstErrorField);
        const inputElement = document.querySelector(
            `[name="${bracketNotation}"]`
        ) as HTMLInputElement | null;
        if (inputElement) {
            inputElement.focus();
        }
    }
};
