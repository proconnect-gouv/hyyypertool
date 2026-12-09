import { island } from "#src/lib/island";
import { decodeHtmlEntities, render } from "#src/lib/response-templates";
import { callout } from "#src/ui/callout";
import { input } from "#src/ui/form";
import { alert } from "#src/ui/notice";
import { table } from "#src/ui/table";
import { tabs } from "#src/ui/tabs";
import { tag } from "#src/ui/tag";
import { useEffect, useRef, type RefObject } from "hono/jsx";
import {
  batch,
  computed,
  type ReadonlySignal,
  type Signal,
  signal,
} from "hono/jsx/signal";
import { AVAILABLE_VARIABLES, SAMPLE_DATA } from "./render";

//

export interface TemplateMetadata {
  id: string;
  label: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateEditorProps extends Record<string, unknown> {
  initialTemplate?: string;
  initialLabel?: string;
  initialEndUserReason?: string;
  initialAllowEditing?: boolean;
}

//

export const TemplateEditor = island(
  import.meta.url,
  function TemplateEditor({
    initialTemplate = "",
    initialLabel = "",
    initialEndUserReason = "",
    initialAllowEditing = false,
  }: TemplateEditorProps) {
    const template = signal(decodeHtmlEntities(initialTemplate));
    const labelSignal = signal(initialLabel);
    const sampleData = signal({ ...SAMPLE_DATA });
    const showSampleEditor = signal(false);
    const activeTab = signal<"editor" | "preview">("editor");
    const labelError = signal("");
    const contentError = signal("");
    const labelInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const endUserReasonSignal = signal(initialEndUserReason);
    const endUserReasonError = signal("");
    const endUserReasonInputRef = useRef<HTMLInputElement>(null);
    const allowEditingSignal = signal(initialAllowEditing ?? false);

    const renderResult = computed(() =>
      render(template.value, sampleData.value),
    );

    useEffect(() => {
      const form = textareaRef.current?.closest(
        "form",
      ) as HTMLFormElement | null;
      if (!form) return;
      formRef.current = form;

      const validate = (e: Event) => {
        const labelEmpty = !labelSignal.peek().trim();
        const contentEmpty = !template.peek().trim();
        const motifEmpty = !endUserReasonSignal.peek().trim();
        endUserReasonError.value = motifEmpty
          ? "Le motif de refus ne peut pas être vide"
          : "";
        labelError.value = labelEmpty ? "Le titre ne peut pas être vide" : "";
        contentError.value = contentEmpty
          ? "Le contenu ne peut pas être vide"
          : "";
        if (labelEmpty || contentEmpty || motifEmpty) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (labelEmpty) {
            labelInputRef.current?.focus();
          } else if (motifEmpty) {
            endUserReasonInputRef.current?.focus();
          } else {
            activeTab.value = "editor";
            textareaRef.current?.focus();
          }
        }
      };

      form.addEventListener("submit", validate);
      form.addEventListener("htmx:before-request", validate);
      return () => {
        form.removeEventListener("submit", validate);
        form.removeEventListener("htmx:before-request", validate);
      };
    }, []);

    const { base, list, tab, panel } = tabs();

    return (
      <>
        <input type="hidden" name="label" value={labelSignal.value} />
        <input type="hidden" name="content" value={template.value} />
        <input
          type="hidden"
          name="end_user_reason"
          value={endUserReasonSignal.value}
        />
        <input
          type="hidden"
          name="allow_editing"
          value={String(allowEditingSignal.value)}
        />
        <div class="mb-6">
          <TitleInput
            label={labelSignal}
            error={labelError}
            inputRef={labelInputRef}
          />
        </div>

        <div class="mb-6">
          <EndUserReasonInput
            value={endUserReasonSignal}
            error={endUserReasonError}
            inputRef={endUserReasonInputRef}
          />
        </div>

        <div class="mb-6">
          <AllowEditingToggle value={allowEditingSignal} />
        </div>

        <div class={base()}>
          <ul class={list()} role="tablist" aria-label="Modele">
            <li role="presentation">
              <button
                type="button"
                class={tab({ selected: activeTab.value === "editor" })}
                role="tab"
                aria-selected={activeTab.value === "editor" ? "true" : "false"}
                aria-controls="tab-editor-panel"
                id="tab-editor"
                tabIndex={activeTab.value === "editor" ? 0 : -1}
                onClick={() => (activeTab.value = "editor")}
              >
                Modifier
              </button>
            </li>
            <li role="presentation">
              <button
                type="button"
                class={tab({ selected: activeTab.value === "preview" })}
                role="tab"
                aria-selected={activeTab.value === "preview" ? "true" : "false"}
                aria-controls="tab-preview-panel"
                id="tab-preview"
                tabIndex={activeTab.value === "preview" ? 0 : -1}
                onClick={() => (activeTab.value = "preview")}
              >
                Apercu
              </button>
            </li>
          </ul>
          <div
            class={panel({ selected: activeTab.value === "editor" })}
            role="tabpanel"
            aria-labelledby="tab-editor"
            id="tab-editor-panel"
            tabIndex={0}
          >
            <TemplateEditorPanel
              template={template}
              textareaRef={textareaRef}
              error={contentError}
            />
          </div>
          <div
            class={panel({ selected: activeTab.value === "preview" })}
            role="tabpanel"
            aria-labelledby="tab-preview"
            id="tab-preview-panel"
            tabIndex={0}
          >
            <TemplatePreviewPanel renderResult={renderResult} />
          </div>
        </div>

        <details
          open={showSampleEditor.value}
          onToggle={(e: Event) =>
            (showSampleEditor.value = (e.target as HTMLDetailsElement).open)
          }
        >
          <summary class="cursor-pointer p-2 text-sm">
            <span class="ml-2">Modifier les données d&apos;exemple</span>
          </summary>
          <SampleDataEditor sampleData={sampleData} />
        </details>
      </>
    );
  },
);

//

function TitleInput(props: {
  label: Signal<string>;
  error: Signal<string>;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const { label: labelSignal, error, inputRef } = props;
  return (
    <>
      <label class="sr-only" htmlFor="template-label">
        Titre du template
      </label>
      <input
        class={input({
          intent: error.value ? "error" : undefined,
          class: `
            text-xl
            not-focus:bg-transparent
            not-focus:shadow-none
          `,
        })}
        placeholder={"Titre du template"}
        id="template-label"
        onInput={(e) => {
          const { value } = e.currentTarget as HTMLInputElement;
          labelSignal.value = value;
          if (value.trim()) error.value = "";
        }}
        ref={inputRef}
        type="text"
        value={labelSignal.value}
      />
      {error.value && (
        <p class="mt-1 text-sm text-red-600" role="alert">
          {error.value}
        </p>
      )}
    </>
  );
}

function EndUserReasonInput(props: {
  value: Signal<string>;
  error: Signal<string>;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const { value: valueSignal, error, inputRef } = props;
  return (
    <>
      <p class="mb-0">Motif de refus pour l'usager :</p>
      <input
        class={input({
          intent: error.value ? "error" : undefined,
        })}
        id="template-refusal-reason"
        onInput={(e) => {
          const { value } = e.currentTarget as HTMLInputElement;
          valueSignal.value = value;
          if (value.trim()) error.value = "";
        }}
        type="text"
        value={valueSignal.value}
        ref={inputRef}
      />
      {error.value && (
        <p class="mt-1 text-sm text-red-600" role="alert">
          {error.value}
        </p>
      )}
    </>
  );
}
//

interface TemplateEditorPanelProps {
  template: Signal<string>;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  error: Signal<string>;
}

function TemplateEditorPanel({
  template,
  textareaRef,
  error,
}: TemplateEditorPanelProps) {
  const onInsertVariable = (key: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = template.value || "";
    const insert = `\${ ${key} }`;

    template.value = text.slice(0, start) + insert + text.slice(end);

    requestAnimationFrame(() => {
      textarea.focus();
      const newPos = start + insert.length;
      textarea.setSelectionRange(newPos, newPos);
    });
  };

  return (
    <div class="mb-4">
      <p class="text-grey-625 dark:text-grey-200 mb-2 text-sm">
        Cliquez sur une variable pour l&apos;insérer à la position du curseur
      </p>
      <div class="mb-2 flex flex-wrap gap-2">
        {AVAILABLE_VARIABLES.map((v) => (
          <button
            key={v.key}
            type="button"
            class={tag({ size: "sm" })}
            onClick={() => onInsertVariable(v.key)}
            title={`Insérer \${ ${v.key} }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      <label class="sr-only" htmlFor="template-input">
        Contenu du template
      </label>
      <textarea
        class={input({ intent: error.value ? "error" : undefined })}
        id="template-input"
        onInput={(e) => {
          const { value } = e.currentTarget as HTMLTextAreaElement;
          template.value = value;
          if (value.trim()) error.value = "";
        }}
        placeholder="Bonjour ${ given_name } ${ family_name },&#10;&#10;Votre demande pour ${ organization_name } a été traitée."
        ref={textareaRef}
        rows={22}
        value={template.value}
      >
        {template.value}
      </textarea>
      {error.value && (
        <p class="mt-1 text-sm text-red-600" role="alert">
          {error.value}
        </p>
      )}
    </div>
  );
}

//

interface TemplatePreviewPanelProps {
  renderResult: ReadonlySignal<{ result: string; missing: string[] }>;
}

function TemplatePreviewPanel({ renderResult }: TemplatePreviewPanelProps) {
  const { base: callout_base, text: callout_text } = callout();
  const { base: alert_base } = alert({ intent: "warning" });
  return (
    <>
      <div class={callout_base({ class: "mb-6" })}>
        <p class={callout_text({ class: "whitespace-pre-wrap" })}>
          {renderResult.value.result}
        </p>
      </div>
      {renderResult.value.missing.length > 0 && (
        <div class={alert_base()} role="alert">
          <p>Variables inconnues : {renderResult.value.missing.join(", ")}</p>
        </div>
      )}
    </>
  );
}

//

interface SampleDataEditorProps {
  sampleData: Signal<Record<string, string>>;
}

function SampleDataEditor({ sampleData }: SampleDataEditorProps) {
  const handleInput = (key: string, value: string) => {
    batch(() => {
      const current = sampleData.peek();
      sampleData.value = { ...current, [key]: value };
    });
  };

  return (
    <div class="mt-2">
      <table class={table()}>
        <caption>Données d&apos;exemple</caption>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Valeur</th>
          </tr>
        </thead>
        <tbody>
          {AVAILABLE_VARIABLES.map((v) => (
            <tr key={v.key}>
              <td>
                <code>{`\${ ${v.key} }`}</code>
              </td>
              <td class="box-border">
                <input
                  type="text"
                  class={input()}
                  value={sampleData.value[v.key]}
                  onInput={(e) =>
                    handleInput(
                      v.key,
                      (e.currentTarget as HTMLInputElement).value,
                    )
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AllowEditingToggle({ value }: { value: Signal<boolean> }) {
  return (
    <div class="flex items-center gap-3">
      <label htmlFor="allow-editing" class="text-sm">
        Autoriser l'utilisateur à modifier ses informations personnelles
      </label>
      <button
        type="button"
        role="switch"
        aria-checked={value.value ? "true" : "false"}
        id="allow-editing"
        onClick={() => (value.value = !value.value)}
        class={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          value.value ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <span
          class={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            value.value ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
