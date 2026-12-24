import { expect, test } from "bun:test";

// The server function is built on import, so a builder method renamed by TanStack Start throws here.
test("the admin login server function can be built", async () => {
  const { requestAdminMagicLink } = await import("./admin-login.functions");
  expect(typeof requestAdminMagicLink).toBe("function");
});
