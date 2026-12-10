//

import { island } from "#src/lib/island";

import { button } from "#src/ui/button";
import { Svg } from "#src/ui/icons/components";

//

export const BackButton = island(import.meta.url, function BackButton() {
  return (
    <button
      class={button({ icon: "left", size: "sm", type: "tertiary" })}
      onClick={() => history.back()}
      type="button"
    >
      <Svg name="arrow-go-back" />
      retour
    </button>
  );
});
