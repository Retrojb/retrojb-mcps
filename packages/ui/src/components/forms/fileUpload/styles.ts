import {
  fileUploadStyles as fileUploadStylesCore,
  type FileUploadVariants as FileUploadVariantsCore,
} from "@retrojb/ui-core";

import { tv } from "../../../lib/tv";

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
  extend: fileUploadStylesCore,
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
      "box-border",
      "transition-colors motion-reduce:transition-none",
      "data-[dragging=true]:border-solid data-[dragging=true]:border-accent data-[dragging=true]:bg-surface-raised-1",
      "data-[disabled=true]:opacity-60",
    ],
    // `--foreground-muted`, 6.25–9.55 / 5.67–7.68:1.
    hint: "",
    list: "list-none",
    /*
     * One selected file. The row edge is `--border-strong`, so the row reads
     * as a box at 3:1 (1.4.11). `min-w-0` and the truncating name keep a long
     * file name from widening the form (1.4.10).
     */
    file: ["box-border"],
    fileText: "",
    fileName: "truncate",
    fileMeta: "",
    // A per-file error, `--danger` at 6.26–9.56 / 7.04–9.54:1.
    fileError: "",
    // The URL field and its Add button on one row; they wrap at 320px.
    urlRow: "",
    urlField: "",
  },

  // Every variant is listed, in the core's order, even with no web class. A
  // child's variant keys come first when tv merges, and tailwind-merge keeps
  // the last of two conflicting classes, so another order changes which one
  // survives.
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
});

/**
 * The variant props of {@link fileUploadStyles}: `variant`.
 *
 * @public
 */
type FileUploadVariants = FileUploadVariantsCore;

export { fileUploadStyles };
export type { FileUploadVariants };
