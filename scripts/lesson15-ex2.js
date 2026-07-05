// Exercise 15g: Import isWeekend with a renamed name (isSatSun)
import isSatSun from "./isWeekend.js";

// Test the renamed import
const testEx15g = () => {
  const today = dayjs();

  console.log("15g - Testing isSatSun() with renamed import:");

  // Test with multiple dates
  for (let i = 0; i < 7; i++) {
    const date = today.add(i, "days");
    const dateStr = date.format("dddd, MMMM D");
    const isWeekendDay = isSatSun(date);
    console.log(`  ${dateStr}: ${isWeekendDay ? "Weekend" : "Weekday"}`);
  }
};

testEx15g();
