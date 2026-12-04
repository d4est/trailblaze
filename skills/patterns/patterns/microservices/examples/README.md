# Examples: Microservices

Longer code examples of the pattern, linked from the README's *Example* section.

## A shop with two services, in TypeScript and SQL

Two services, `orders` and `catalog`, each in its own repository with its own deployment pipeline. Each has its own database user, so neither can read the other's tables; orders gets prices only through the catalog's HTTP API.

```text
catalog/              its own repository and pipeline: builds, tests and deploys catalog alone
  src/server.ts       GET /products/:id
  db/grants.sql
orders/               its own repository and pipeline
  src/fetch-price.ts  calls the catalog's API
  test/catalog.contract.test.ts
```

```sql
-- catalog/db/grants.sql: one database server, one user per service
CREATE USER catalog_service;
GRANT SELECT, INSERT, UPDATE, DELETE ON catalog.products TO catalog_service;
-- orders_service gets no grant on catalog.*: it must go through the catalog's API
```

```ts
// catalog/src/server.ts: the catalog's data leaves only through its API
app.get("/products/:id", async (request, reply) => {
  const product = await products.findById(request.params.id);
  if (!product) return reply.code(404).send();
  return { id: product.id, price: product.price };
});

// orders/src/fetch-price.ts: orders tolerates the catalog being down
export class CatalogUnavailableError extends Error {}

export async function fetchPrice(productId: string): Promise<number> {
  const response = await fetch(`${CATALOG_URL}/products/${productId}`).catch(() => undefined);
  if (!response?.ok) throw new CatalogUnavailableError(productId);
  return (await response.json()).price;
}
```

The contract test is written by the orders developers and runs in the catalog's build, so a catalog release that breaks what orders reads fails before it deploys:

```ts
// orders/test/catalog.contract.test.ts, run in the catalog's pipeline
test("a product carries the id and price orders reads", async () => {
  const response = await fetch(`${CATALOG_URL}/products/${KNOWN_PRODUCT_ID}`);
  const body = await response.json();
  assert.equal(typeof body.id, "string");
  assert.equal(typeof body.price, "number");
});
```
