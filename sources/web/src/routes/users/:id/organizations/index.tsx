//

import type { AppContext } from "#src/middleware/context";
import { PaginationSchema } from "#src/schema";
import { OrganizationsByUserCount } from "#src/ui/moderations/OrganizationsByUser";
import { zValidator } from "@hono/zod-validator";
import { roles } from "@~/hyyyperbase";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { match } from "ts-pattern";
import { ParamSchema, QuerySchema } from "./context";
import { get_organizations_by_user_id } from "./get_organizations_by_user_id.query";
import { Table } from "./Table";

//

export default new Hono<AppContext>().get(
  "/",
  jsxRenderer(),
  zValidator("param", ParamSchema),
  zValidator("query", QuerySchema),
  async function GET({ req, var: { identite_pg, hyyyper_user }, render }) {
    const { id: user_id } = req.valid("param");
    const { describedby, page_ref } = req.valid("query");

    const pagination = match(PaginationSchema.safeParse(req.query()))
      .with({ success: true }, ({ data }) => data)
      .otherwise(() => PaginationSchema.parse({}));

    const organizations_collection = await get_organizations_by_user_id(
      identite_pg,
      {
        user_id,
        pagination: { ...pagination, page: pagination.page - 1 },
      },
    );

    const is_editor = hyyyper_user.role !== roles.enum.visitor;
    return render(
      <>
        <Table
          is_editor={is_editor}
          pagination={pagination}
          organizations_collection={organizations_collection}
          user_id={user_id}
          describedby={describedby}
          page_ref={page_ref}
        />
        <OrganizationsByUserCount
          count={organizations_collection.count}
          hx-swap-oob="true"
        />
      </>,
    );
  },
);
