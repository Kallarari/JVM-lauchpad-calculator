export function safeEval(expr: string): number {
  try {
    const sanitized = expr.replace(/[^-()\d/*+.]/g, "");
    return eval(sanitized);
  } catch {
    return NaN;
  }
}
