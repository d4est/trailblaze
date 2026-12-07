# Sources: Pattern name

One entry per quote, each a level-3 heading under *Entries*. A claim's footnote links to its entry by the heading's anchor: the entry `### Smith 2001` is `[Smith 2001](sources.md#smith-2001)`. Two quotes from one source are two entries, such as `Smith 2001, chapter 2` and `Smith 2001, chapter 5`. Two works of one author and one year each put a few words of their title after the year, such as `Smith 2001 Patterns, chapter 2`: the footnote shows only the heading, and `npm run check` fails on two works with the same name before the first comma. Keep only the entries something cites: a footnote in the README, `history.md` or `faq.md`, or a link under *Disagreements*; `npm run check` fails on an entry nothing cites. One entry per quote makes a long file on purpose: each `verified` entry's Link points at its own quote, so a shorter shape would still repeat it. What the entries rest on, such as the copy read or the rank given to a source and why, goes under *Notes*.

Rank: original author > edited book or paper > major vendor docs > blogs. Blogs illustrate only and never ground *Enters when / Avoid when*. An author's own words rank as the original author wherever they are hosted, such as an interview on another person's site, and so does the author's reply in the comments of their own page. A text its author's site no longer serves is read from a copy: its entries link to the copy and are `secondary`.

Every entry has these six fields, and a seventh only when it says why it has no pointer:

- **Author**, **Title**: as the source gives them. Two authors go in Author as `Jane Smith, Sam Jones` and in the heading as `Smith and Jones 2001`.
- **Year**: four digits: the year the page carries; for a reply in the comments, the reply's year; for a wiki page, the year of the author's own entry; for a living document with no date, such as tool docs, the year it was read.
- **Link**: an http or https URL, such as the publisher's page of a book. A `verified` entry's Link points at its quote, so the reader lands on it: a text fragment on an HTML page, `#:~:text=` and words of the quote, or `start,end` for a long one; `#page=N` in a PDF. Inside a fragment's text, write `-`, `,` and `&` as `%2D`, `%2C` and `%26`, end each term on a word, not on punctuation, since a GitHub autolink drops a trailing `.`, and take the page's own quote marks, since a browser does not take ’ for '. A fragment whose start the page prints twice is fine when the first copy is the quote, since a browser lands on the first. A `secondary` entry may point at its quote; a `from-memory` one does not, since nobody has checked its quote against the text yet.
- **Quote**: a short verbatim quote in double quotes, then its location in parentheses. At most 300 characters between the quote marks: quotes rely on fair use. A footnote marker inside the quote stays verbatim, and the location says so. A quote that ends on a colon before a list names the list's items in its location.
- **Status**: `verified` (primary text read), `secondary` (taken from a reputable secondary source) or `from-memory` (not checked yet). A `reviewed` pattern cites no `from-memory` entry.
- **No pointer**: only on a `verified` entry whose Link cannot point at the quote, with the reason, such as `print book; the quote is on p. 14`.

## Notes

What the entries below rest on, where the rules above leave it open: the copy read when the original is gone, the rank given to a source and why, the year taken for a page, and the page numbers used. Write `None.` when nothing needs saying.

## Entries

### Smith 2001

- **Author**: Jane Smith
- **Title**: Example Title
- **Year**: 2001
- **Link**: https://example.org/example-title
- **Quote**: "A short verbatim quote that grounds the claim." (chapter 2, p. 14)
- **Status**: from-memory

### Jones 2010

- **Author**: Sam Jones
- **Title**: Another Example
- **Year**: 2010
- **Link**: https://example.org/another-example#:~:text=The%20domain%20is%20two%20layers
- **Quote**: "The domain is two layers, not one." (section 3)
- **Status**: verified

## Disagreements

Where reputable sources disagree, record the question and both sides here, each linked to its entry, such as:

- **Is the domain one layer or several?** [Smith 2001](#smith-2001) holds it is one; [Jones 2010](#jones-2010) splits it in two.

The README states the pick and why.
