// 0 -> "01", 1 -> "02", ...
export function formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
}
