import { describe, expect, it } from "vitest";
import { APPLICATION_START_DATE, APPLICATION_END_DATE, getCountdown } from "../components/CountdownTimer";

describe("Application countdown restart", () => {
  it("starts with 7 days and 21 hours", () => {
    expect(getCountdown(APPLICATION_START_DATE)).toEqual({
      days: 7, hours: 21, minutes: 0, seconds: 0, hasEnded: false,
    });
  });

  it("decreases over time instead of restarting on each visit", () => {
    expect(getCountdown(APPLICATION_START_DATE + 1000)).toEqual({
      days: 7, hours: 20, minutes: 59, seconds: 59, hasEnded: false,
    });
    expect(getCountdown(APPLICATION_START_DATE + 86400000).days).toBe(6);
  });

  it("ends at the shared deadline without negative values", () => {
    expect(getCountdown(APPLICATION_END_DATE + 1000)).toEqual({
      days: 0, hours: 0, minutes: 0, seconds: 0, hasEnded: true,
    });
  });
});
