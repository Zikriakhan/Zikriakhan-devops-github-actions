const assert = require("node:assert/strict");
const test = require("node:test");

const { createServer } = require("./app");

test("GET / returns an Express greeting", async () => {
  const server = createServer();
  server.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const { port } = server.address();
    const response = await fetch(`http://localhost:${port}/`);

    assert.equal(response.status, 200);
    assert.equal(await response.text(), "Hello from Express!");
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test("unknown paths return 404", async () => {
  const server = createServer();
  server.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const { port } = server.address();
    const response = await fetch(`http://localhost:${port}/missing`);

    assert.equal(response.status, 404);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
