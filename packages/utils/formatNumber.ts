
/**
 * Format a number as a string with commas as thousands separators.
 * If the input is not a number, it will return "0".
 * @param value The number to be formatted.
 * @returns A string representing the formatted number.
 */
export const formatNumber = (value: string | number) => {
  if (!value) return "0"

  return `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}


/**
 * Format a number as a currency string in Vietnamese dong (VND)
 * with up to 2 decimal places.
 * If the input value is undefined or null, returns an empty string.
 * @param {number | undefined} value - the number to format
 * @returns {string} the formatted string
 */
export const formatCurrency = (value: number | undefined) => {
  if (value === undefined || value === null) return " ";
  const symbol = "VND";
  return (
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
      .format(value)
      .replace(symbol, "")
      .trim() +
    " " +
    symbol
  );
};

