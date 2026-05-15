declare const CHARSETS: {
    numeric: string;
    alpha: string;
    alphanumeric: string;
    hex: string;
};
type CharSetType = keyof typeof CHARSETS | string;
interface GenerateIdOptions {
    length?: number;
    type?: keyof typeof CHARSETS;
    charset?: string;
    prefix?: string;
    suffix?: string;
}

/**
 * Generate a random ID based on the provided options.
 */
declare function generateId(options?: GenerateIdOptions | number): string;
/**
 * Preset: User ID generator
 */
declare const userId: (length?: number) => string;
/**
 * Preset: Content ID generator
 */
declare const contentId: (length?: number) => string;
/**
 * Preset: Numeric ID generator
 */
declare const numericId: (length?: number) => string;
/**
 * Preset: URL Param ID generator (short and clean)
 */
declare const urlId: (length?: number) => string;

export { CHARSETS, type CharSetType, type GenerateIdOptions, contentId, generateId, numericId, urlId, userId };
