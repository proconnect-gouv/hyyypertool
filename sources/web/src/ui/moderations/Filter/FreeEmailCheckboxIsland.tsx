import { createIsland } from "#src/lib/create-island";
import {
  FreeEmailCheckbox,
  type FreeEmailCheckboxProps,
} from "./free-email-checkbox.client";

//

export const FreeEmailCheckboxIsland = createIsland<FreeEmailCheckboxProps>({
  component: FreeEmailCheckbox,
  clientPath: "/src/ui/moderations/Filter/free-email-checkbox.client.js",
  mode: "hydrate",
  exportName: "FreeEmailCheckbox",
  tagName: "x-free-email-checkbox-island",
  rootTagName: "x-free-email-checkbox-root",
});
