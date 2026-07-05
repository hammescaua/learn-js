// Exercise 15f: isWeekend() function as default export in a separate file

export default function isWeekend(date) {
  const dayOfWeek = date.format("dddd");
  return dayOfWeek === "Saturday" || dayOfWeek === "Sunday";
}
