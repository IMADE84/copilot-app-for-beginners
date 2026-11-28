import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it.each([
    ["title", "hobbit", "HOBBIT", "hObBiT", ["The Hobbit"]],
    ["title", "wizard of earthsea", "WIZARD OF EARTHSEA", "wIzArD oF eArThSeA", ["A Wizard of Earthsea"]],
    ["author", "tolkien", "TOLKIEN", "ToLkIeN", ["The Hobbit"]],
    ["author", "ursula k. le guin", "URSULA K. LE GUIN", "UrSuLa K. Le GuIn", ["A Wizard of Earthsea"]]
  ])("matches %s searches without depending on letter case", (_field, lower, upper, mixed, expected) => {
    for (const searchTerm of [lower, upper, mixed]) {
      const results = filterBooks(books, { ...defaultFilters, searchTerm });

      expect(results.map((book) => book.title)).toEqual(expected);
    }
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
