// #region money
export function rupees(text: string): number {          // a named export
  return Number(text.replace(/[^0-9]/g, ''));
}

export const GST = 0.18;

export default function formatRupees(amount: number): string {   // the default export
  return '₹' + amount.toLocaleString('en-IN');
}
// #endregion
