const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const COURSES_2027 = [
  {
    name: "Winter Immersion Experience",
    start: [2027, 1, 18],
    end: [2027, 3, 26],
  },
  {
    name: "Spring Immersion Experience",
    datesTBA: true,
    start: [2027, 4, 12],
    end: [2027, 6, 18],
  },
  {
    name: "Summer Immersion Experience",
    datesTBA: true,
    start: [2027, 7, 5],
    end: [2027, 9, 10],
  },
  {
    name: "Autumn Immersion Experience",
    datesTBA: true,
    start: [2027, 10, 4],
    end: [2027, 12, 10],
  },
];

function toLocalDate([year, month, day]) {
  return new Date(year, month - 1, day);
}

function lisbonToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type) => Number(parts.find((part) => part.type === type).value);
  return new Date(value("year"), value("month") - 1, value("day"));
}

function toIso([year, month, day]) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export const DATES_TBA_LABEL = "Dates to be announced";

// Courses marked datesTBA show "Dates to be announced" instead of their
// provisional dates. Remove the flag once the dates are confirmed.
export function formatCourseRange(course) {
  if (course.datesTBA) return DATES_TBA_LABEL;
  const [, startMonth, startDay] = course.start;
  const [endYear, endMonth, endDay] = course.end;
  return `${startDay} ${MONTHS[startMonth - 1]} – ${endDay} ${MONTHS[endMonth - 1]} ${endYear}`;
}

export function getNextCourse(now = new Date()) {
  const today = lisbonToday(now);
  const confirmed = COURSES_2027.filter((course) => !course.datesTBA);
  const upcoming = confirmed.find((course) => toLocalDate(course.start) >= today);
  return upcoming ?? confirmed[confirmed.length - 1];
}

export function getNextCourseLabel(now = new Date()) {
  return formatCourseRange(getNextCourse(now));
}

const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Midnight in Lisbon on the given date, so every visitor sees the same countdown.
function lisbonMidnight([year, month, day]) {
  const utc = Date.UTC(year, month - 1, day);
  const hourInLisbon = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", hour: "2-digit", hourCycle: "h23" }).format(new Date(utc))
  );
  return new Date(utc - hourInLisbon * 60 * 60 * 1000);
}

export function getNextCourseStart(now = new Date()) {
  return lisbonMidnight(getNextCourse(now).start);
}

// e.g. "18 January 2027"
export function getNextCourseStartLabel(now = new Date()) {
  const [year, month, day] = getNextCourse(now).start;
  return `${day} ${MONTHS_LONG[month - 1]} ${year}`;
}

export function getNextCourseIso(now = new Date()) {
  const course = getNextCourse(now);
  return {
    label: formatCourseRange(course),
    startDate: toIso(course.start),
    endDate: toIso(course.end),
  };
}
