import { createIsland } from "#src/lib/create-island";
import { BackButton } from "./back.client";

//

export const BackButtonIsland = createIsland({
  component: BackButton,
  clientPath: "/src/ui/button/components/back.client.js",
  mode: "hydrate",
  exportName: "BackButton",
  tagName: "x-back-button-island",
  rootTagName: "x-back-button-root",
});
