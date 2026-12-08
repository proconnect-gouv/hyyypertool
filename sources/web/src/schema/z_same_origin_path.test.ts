//

import { expect, test } from "bun:test";
import { z_same_origin_path } from "./z_same_origin_path";

//

test("z_same_origin_path keeps short local paths and refuses other origins", () => {
  const inputs = [
    "/users/42?page=2",
    "/u/jean.bon@yopmail.com",
    "users",
    "//evil.example",
    "/\\evil.example",
    "/.//evil.example",
    "https://evil.example/users",
    "javascript:alert(1)",
    `/moderations?q=${"x".repeat(1024)}`,
  ];

  expect(
    inputs.map((input) => z_same_origin_path.safeParse(input).data),
  ).toEqual([
    "/users/42?page=2",
    "/u/jean.bon@yopmail.com",
    "/users",
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
  ]);
});
