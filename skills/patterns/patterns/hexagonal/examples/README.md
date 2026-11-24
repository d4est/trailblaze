# Examples: Hexagonal

Longer code examples of the pattern, linked from the README's *Example* section.

## Notes, in TypeScript

One secondary (driven) port, `NoteStore`, with two adapters, and one primary (driving) adapter, an HTTP handler. The folder names show the dependency rule: `application/` imports nothing from `adapters/`.

```ts
// application/note.ts
export interface Note {
  title: string;
  body: string;
}

// application/note-store.ts: the secondary port, named by its purpose
import type { Note } from "./note.ts";

export interface NoteStore {
  save(note: Note): Promise<void>;
  findByTitle(title: string): Promise<Note | undefined>;
}

// application/notes.ts: the application, driven through its functions, driving the port
import type { Note } from "./note.ts";
import type { NoteStore } from "./note-store.ts";

export async function addNote(store: NoteStore, note: Note): Promise<void> {
  if (note.title.trim() === "") throw new Error("a note needs a title");
  if (await store.findByTitle(note.title)) throw new Error(`a note named "${note.title}" exists`);
  await store.save(note);
}

// adapters/in-memory-note-store.ts: the second adapter, so tests need no database
import type { Note } from "../application/note.ts";
import type { NoteStore } from "../application/note-store.ts";

export class InMemoryNoteStore implements NoteStore {
  private readonly notes = new Map<string, Note>();
  async save(note: Note) { this.notes.set(note.title, note); }
  async findByTitle(title: string) { return this.notes.get(title); }
}

// adapters/postgres-note-store.ts: the production adapter
import type { Pool } from "pg";
import type { Note } from "../application/note.ts";
import type { NoteStore } from "../application/note-store.ts";

export class PostgresNoteStore implements NoteStore {
  constructor(private readonly pool: Pool) {}
  async save(note: Note) {
    await this.pool.query("insert into notes (title, body) values ($1, $2)", [note.title, note.body]);
  }
  async findByTitle(title: string) {
    const { rows } = await this.pool.query<Note>("select title, body from notes where title = $1", [title]);
    return rows[0];
  }
}

// adapters/http-notes.ts: a primary adapter, turning HTTP into calls on the application
import type { NoteStore } from "../application/note-store.ts";
import { addNote } from "../application/notes.ts";

export function postNoteHandler(store: NoteStore) {
  return async (request: Request): Promise<Response> => {
    const { title, body } = await request.json();
    await addNote(store, { title, body });
    return new Response(null, { status: 201 });
  };
}

// main.ts: the only production code that knows the adapters, and wires them
// const handler = postNoteHandler(new PostgresNoteStore(pool));

// notes.test.ts: the application, driven by a test, with the in-memory adapter
// await addNote(new InMemoryNoteStore(), { title: "a", body: "b" });
```
