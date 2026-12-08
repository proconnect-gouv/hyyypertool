import { z } from "zod";

const placeholder_origin = "http://hyyypertool.localhost";

export const z_same_origin_path = z
  .string()
  .max(1024)
  .transform((value) => URL.parse(value, placeholder_origin))
  .pipe(
    z
      .instanceof(URL)
      .refine(
        ({ origin, pathname }) =>
          origin === placeholder_origin && !pathname.startsWith("//"),
      ),
  )
  .transform(({ pathname, search }) => `${pathname}${search}`);
