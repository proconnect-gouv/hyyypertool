import { createIsland } from "#src/lib/create-island";
import {
  PublicOrganizationsCheckbox,
  type PublicOrganizationsCheckboxProps,
} from "./public-organizations-checkbox.client";

//

export const PublicOrganizationsCheckboxIsland =
  createIsland<PublicOrganizationsCheckboxProps>({
    component: PublicOrganizationsCheckbox,
    clientPath:
      "/src/ui/moderations/Filter/public-organizations-checkbox.client.js",
    mode: "hydrate",
    exportName: "PublicOrganizationsCheckbox",
    tagName: "x-public-organizations-checkbox-island",
    rootTagName: "x-public-organizations-checkbox-root",
  });
