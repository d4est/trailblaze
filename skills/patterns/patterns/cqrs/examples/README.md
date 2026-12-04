# Examples: CQRS

Longer code examples of the pattern, linked from the README's *Example* section.

## Seat booking, in TypeScript and SQL

One bounded context, flight booking, where many agents book seats on the same flights. The command side and the query side share one PostgreSQL database; the query side reads a table kept up to date by the command side's events.

```text
booking/
  commands/book-seat.ts     takes BookSeat, returns nothing
  domain/flight.ts          the rules: a seat is booked once
  queries/free-seats.ts     reads free_seats, changes nothing
  projections/free-seats.ts updates free_seats on SeatBooked
  db/free-seats.sql
```

```ts
// commands/book-seat.ts: a command changes state and returns no value
export async function bookSeat(command: BookSeat): Promise<void> {
  const flight = await flights.getById(command.flightId); // the repository's only read
  flight.book(command.seat, command.passenger); // throws SeatTaken if another agent was first
  await flights.save(flight); // stores the flight and publishes SeatBooked
}
```

```ts
// projections/free-seats.ts: keeps the query side's table up to date
export async function handleSeatBooked(event: SeatBooked): Promise<void> {
  await readDb.query("delete from free_seats where flight_id = $1 and seat = $2", [
    event.flightId,
    event.seat,
  ]);
}
```

```ts
// queries/free-seats.ts: a query returns a result and changes nothing
export function listFreeSeats(flightId: string): Promise<FreeSeatRow[]> {
  return readDb.query("select seat, price from free_seats where flight_id = $1 order by seat", [
    flightId,
  ]);
}
```

```sql
-- db/free-seats.sql: shaped for the screen, not for the rules
CREATE TABLE free_seats (
  flight_id text NOT NULL,
  seat      text NOT NULL,
  price     numeric NOT NULL,
  PRIMARY KEY (flight_id, seat)
);
```

An agent who listed free seats a moment ago may see a seat that is already taken: the screen is stale, and `bookSeat` answers with `SeatTaken`, so the first booking wins.
