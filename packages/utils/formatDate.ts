import dayjs, { Dayjs } from "dayjs";

/**
 * Format a timestamp into a string in the format "dd/MM/yyyy"
 * 
 * @param {number|string|undefined} timestamp - The timestamp to format
 * @returns {string} - The formatted string
 */
export const formatDate = (timestamp: number | string | undefined) => {
  if (!timestamp) return " ";
  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return "Invalid Date";

  return new Intl.DateTimeFormat("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
};


/**
 * Format a timestamp into a string in the format "HH:mm:ss dd/MM/yyyy"
 * 
 * @param {number|string|undefined} timestamp - The timestamp to format
 * @returns {string} - The formatted string
 */

export const formatDateTime = (timestamp: number | string | undefined) => {
  if (!timestamp) return " ";

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return "Invalid Date";

  const pad = (n: number) => String(n).padStart(2, "0");

  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const ss = pad(date.getSeconds());

  const dd = pad(date.getDate());
  const MM = pad(date.getMonth() + 1);
  const yyyy = date.getFullYear();

  return `${hh}:${mm}:${ss} ${dd}/${MM}/${yyyy}`;
};

/**
 * Parse a range string into a tuple of two Dayjs objects.
 * The range string should be in the format "HH:mm A - HH:mm A".
 * If the range string is null or undefined, return [null, null]
 * If the range string is invalid, return [null, null]
 *
 * @param {string | null | undefined} rangeStr - The range string to parse
 * @returns {[Dayjs | null, Dayjs | null]} - The parsed tuple of two Dayjs objects
 */
export const parseRangeString = (rangeStr?: string | null): [Dayjs | null, Dayjs | null] => {
  if (!rangeStr) return [null, null];

  const [start, end] = rangeStr.split(" - ");
  return [
    dayjs(start, "hh:mm A"),
    dayjs(end, "hh:mm A")
  ];
};

/**
 * Format a range of two Dayjs objects into a string in the format "HH:mm A - HH:mm A"
 * If the range is null or undefined, return an empty string
 * If the range is invalid, return an empty string
 *
 * @param {[Dayjs | null, Dayjs | null] | null} value - The range of two Dayjs objects to format
 * @returns {string} - The formatted string
 */
export const formatRangeToString = (value: [Dayjs | null, Dayjs | null] | null) => {
  if (!value || !value[0] || !value[1]) return "";

  return `${value[0].format("hh:mm A")} - ${value[1].format("hh:mm A")}`;
};