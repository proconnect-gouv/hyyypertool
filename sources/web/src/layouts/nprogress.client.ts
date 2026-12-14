//

import nProgress from "nprogress";

//

document.addEventListener("htmx:before:request", () => {
  nProgress.start();
});

document.addEventListener("htmx:finally:request", () => {
  nProgress.done();
});
