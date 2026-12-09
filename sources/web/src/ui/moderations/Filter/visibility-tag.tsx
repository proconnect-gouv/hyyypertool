import { icon } from "#src/ui/icons";
import { tag } from "#src/ui/tag";

export function VisibilityTag({
  label,
  on_change,
  visible,
}: {
  label: string;
  on_change: (visible: boolean) => void;
  visible: boolean;
}) {
  return (
    <label
      class={tag({
        class:
          "m-1 gap-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
        visibility: visible ? "visible" : "hidden",
      })}
    >
      <input
        checked={visible}
        class="sr-only"
        type="checkbox"
        onInput={(e) =>
          on_change((e.currentTarget as HTMLInputElement).checked)
        }
      />
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="1em"
        viewBox="0 0 24 24"
        width="1em"
      >
        <path class={icon({ name: visible ? "eye" : "eye-off" })} />
      </svg>
      {visible ? "Cacher" : "Voir"} les {label}
    </label>
  );
}
