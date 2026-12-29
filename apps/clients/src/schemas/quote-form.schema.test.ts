import { expect, test } from "vitest";
import { quoteFormSchema } from "./quote-form.schema";

// The form once accepted any 10 or more digits, so leads arrived that nobody could call.
test.each([
  ["(202) 555-0123", true],
  ["+1 202 555 0123", true],
  ["0000000000", false],
  ["202555012", false],
  ["2025550123456789", false],
  ["202-555-0123 ext 45", false],
])("phone %s is accepted: %s", (phone, ok) => {
  expect(quoteFormSchema.shape.phone.safeParse(phone).success).toBe(ok);
});
