import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `FileUpload` and `FileUrlInput`, callable on its own
 * to match markup this package does not own.
 *
 * @remarks
 * ### Why it lives outside `FileUpload.tsx`
 *
 * `FileUpload.tsx` carries `"use client"`, which marks everything that module
 * exports as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why the drop zone is not the control
 *
 * Dragging is a pointer gesture, so the drop zone is only a larger target
 * around a real `Button` that opens the file picker. Keyboard, switch and
 * screen reader users use the button; nobody has to drag (2.1.1, 2.5.7).
 *
 * @example
 * ```tsx
 * const slots = fileUploadStyles({ variant: "dropzone" });
 * <div className={slots.dropzone()}>…</div>
 * ```
 *
 * @see packages/ui/src/components/forms/fileUpload/FileUploadSpec.yaml
 *
 * @public
 */
const fileUploadStyles = tv({
  slots: {
    /*
     * The native input, visually hidden but kept in the DOM: it is what the
     * form submits and what `Field`'s label names. It is taken out of the tab
     * order, because the visible button is the control people reach.
     */
    input: "sr-only",
    /*
     * The drop zone. `--border-strong` dashed edge, 4.16–6.36:1 light and
     * 3.78–5.12:1 dark, so it reads as a region at 3:1 (1.4.11). While a file
     * is dragged over it the edge turns `--accent` (6.19–9.45 / 7.60–10.30:1)
     * and goes solid, so the change is shape as well as colour (1.4.1).
     */
    dropzone: [
      "box-border flex w-full min-w-0 flex-col items-center justify-center gap-(--space-2)",
      "rounded-control border-2 border-dashed border-border-strong",
      "bg-surface-base px-(--space-4) py-(--space-6) text-center",
      "transition-colors motion-reduce:transition-none",
      "data-[dragging=true]:border-solid data-[dragging=true]:border-accent data-[dragging=true]:bg-surface-raised-1",
      "data-[disabled=true]:opacity-60",
    ],
    // `--foreground-muted`, 6.25–9.55 / 5.67–7.68:1.
    hint: "m-0 text-body-sm text-foreground-muted",
    list: "m-0 flex list-none flex-col gap-(--space-2) p-0",
    /*
     * One selected file. The row edge is `--border-strong`, so the row reads
     * as a box at 3:1 (1.4.11). `min-w-0` and the truncating name keep a long
     * file name from widening the form (1.4.10).
     */
    file: [
      "box-border flex min-w-0 items-center gap-(--space-3)",
      "rounded-control border border-solid border-border-strong",
      "bg-surface-raised-1 px-(--space-3) py-(--space-2)",
    ],
    fileText: "flex min-w-0 flex-1 flex-col",
    fileName: "truncate text-body-sm text-foreground",
    fileMeta: "text-caption text-foreground-muted",
    // A per-file error, `--danger` at 6.26–9.56 / 7.04–9.54:1.
    fileError: "text-caption font-medium text-danger",
    // The URL field and its Add button on one row; they wrap at 320px.
    urlRow: "flex min-w-0 flex-wrap items-end gap-(--space-2)",
    urlField: "min-w-[12rem] flex-1",
  },

  variants: {
    /*
     * `button` is the button alone. `dropzone` puts it inside a dashed region
     * that also accepts dropped files.
     */
    variant: {
      button: {},
      dropzone: {},
    },
  },

  defaultVariants: {
    variant: "dropzone",
  },
});

/**
 * The variant props of {@link fileUploadStyles}: `variant`.
 *
 * @public
 */
type FileUploadVariants = VariantProps<typeof fileUploadStyles>;

export { fileUploadStyles };
export type { FileUploadVariants };
