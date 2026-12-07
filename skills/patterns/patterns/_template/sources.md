# Sources: Pattern name

One entry per source, each a level-3 heading under *Entries*. A claim's footnote links to its entry by the heading's anchor: the entry `### Smith 2001` is `[Smith 2001](sources.md#smith-2001)`. Two quotes from one source are two entries, such as `Smith 2001, chapter 2` and `Smith 2001, chapter 5`. Two works of one author and one year each put a few words of their title after the year, such as `Smith 2001 Patterns, chapter 2`: the footnote shows only the heading, and `npm run check` fails on two works with the same name before the first comma. Keep only the entries something cites: a footnote in the README, `history.md` or `faq.md`, or a link under *Disagreements*; `npm run check` fails on an entry nothing cites.

Rank: original author > edited book or paper > major vendor docs > blogs. Blogs illustrate only and never ground *Enters when / Avoid when*.

Every entry has these six fields, and a seventh only when it says why it has no pointer:

- **Author**, **Title**: as the source gives them.
- **Year**: four digits.
- **Link**: an http or https URL, such as the publisher's page of a book. A `verified` entry's Link points at its quote, so the reader lands on it: a text fragment on an HTML page, `#:~:text=` and words of the quote, or `start,end` for a long one; `#page=N` in a PDF. Inside a fragment's text, write `-`, `,` and `&` as `%2D`, `%2C` and `%26`, end each term on a word, not on punctuation, since a GitHub autolink drops a trailing `.`, and take the page's own quote marks, since a browser does not take ’ for '. A `secondary` entry may point at its quote; a `from-memory` one does not, since nobody has checked its quote against the text yet.
- **Quote**: a short verbatim quote in double quotes, then its location in parentheses. At most 300 characters between the quote marks: quotes rely on fair use.
- **Status**: `verified` (primary text read), `secondary` (taken from a reputable secondary source) or `from-memory` (not checked yet). A `reviewed` pattern cites no `from-memory` entry.
- **No pointer**: only on a `verified` entry whose Link cannot point at the quote, with the reason, such as `print book; the quote is on p. 14`.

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
