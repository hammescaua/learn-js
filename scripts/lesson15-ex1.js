// Exercise 15a: Date 5 days after today in format '<Month> <Day of Month>'
const ex15a = () => {
  const today = dayjs();
  const fiveDaysLater = today.add(5, "days");
  const formatted = fiveDaysLater.format("MMMM D");
  document.getElementById("result-15a").textContent = formatted;
  console.log("15a - 5 days after today:", formatted);
};

// Exercise 15b: Date 1 month after today in format '<Month> <Day of Month>'
const ex15b = () => {
  const today = dayjs();
  const oneMonthLater = today.add(1, "month");
  const formatted = oneMonthLater.format("MMMM D");
  document.getElementById("result-15b").textContent = formatted;
  console.log("15b - 1 month after today:", formatted);
};

// Exercise 15c: Date 1 month before today using .subtract() in format '<Month> <Day of Month>'
const ex15c = () => {
  const today = dayjs();
  const oneMonthBefore = today.subtract(1, "month");
  const formatted = oneMonthBefore.format("MMMM D");
  document.getElementById("result-15c").textContent = formatted;
  console.log("15c - 1 month before today:", formatted);
};

// Exercise 15d: Get day of week from a date in format '<Day of Week>'
const ex15d = () => {
  const today = dayjs();
  const dayOfWeek = today.format("dddd");
  document.getElementById("result-15d").textContent = dayOfWeek;
  console.log("15d - Today day of week:", dayOfWeek);
};

// Exercise 15e: Create isWeekend(date) function that returns whether date is Saturday or Sunday
const isWeekend = (date) => {
  const dayOfWeek = date.format("dddd");
  return dayOfWeek === "Saturday" || dayOfWeek === "Sunday";
};

const ex15e = () => {
  const today = dayjs();

  // Test with multiple dates
  const testDates = [
    today,
    today.add(1, "day"),
    today.add(2, "days"),
    today.add(3, "days"),
    today.add(4, "days"),
    today.add(5, "days"),
    today.add(6, "days"),
  ];

  let results = "";
  testDates.forEach((date, index) => {
    const dateStr = date.format("dddd, MMMM D");
    const isWeekendDay = isWeekend(date);
    results += `${dateStr}: ${isWeekendDay ? "Weekend" : "Weekday"}\n`;
  });

  document.getElementById("result-15e").textContent = results;
  console.log("15e - isWeekend() tests:\n" + results);
};

// Run all exercises
ex15a();
ex15b();
ex15c();
ex15d();
ex15e();
