// #region money
/** "₹13,998" → 13998, "− ₹1,400" → 1400 */
export function rupees(text: string | null): number {
  return Number((text ?? '').replace(/[^0-9]/g, ''));
}
// #endregion
