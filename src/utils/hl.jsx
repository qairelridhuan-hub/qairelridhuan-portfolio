// Wraps quantity-like numbers ("207 UAT test cases", "100%", "30+", "90-day",
// "1st", "60-minute") in <mark className="num">. Version numbers such as
// "Vue 3" or "PHP 8.3" are left alone because they carry no unit.
const UNITS = 'UAT test cases|test cases|day|minute|hour|UAT|test|cases?|layers?|platforms?|months?|mos|years?|users?|schools?|semesters?|technologies|projects?|internships?|states?|roles?|modules?|teachers?|admins?|administrators?|participants?|teams?|members?'
const RE = new RegExp(
  `(\\b\\d+(?:[.,]\\d+)?(?:%|\\+)|\\b\\d+(?:[.,]\\d+)?[-\\s](?:${UNITS})\\b|\\b\\d+(?:st|nd|rd|th)\\b|\\bGPA (?:above )?\\d\\.\\d+|\\b\\d\\.\\d+ in (?:the )?first semester)`,
  'g',
)

export default function hl(text) {
  if (typeof text !== 'string') return text
  const parts = text.split(RE)
  if (parts.length === 1) return text
  return parts.map((p, i) => (i % 2 ? <mark key={i} className="num">{p}</mark> : p))
}
