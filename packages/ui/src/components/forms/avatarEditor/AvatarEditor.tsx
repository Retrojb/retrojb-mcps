"use client";

import { Camera, Trash2, Upload, ZoomIn, ZoomOut } from "lucide-react";
import {
  type ChangeEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { Button } from "../../actions/Button";
import { DropdownMenu, MenuItem } from "../../actions/dropdownMenu";
import { Modal } from "../../containers/modal";
import { Avatar } from "../../content/avatar";
import { Icon } from "../../content/icon";
import { formatBytes, validateFiles } from "../fileUpload/validation";
import { avatarEditorStyles } from "./styles";
import type { IAvatarEditorMessages, IAvatarEditorProps } from "./types";

const DEFAULT_ACCEPT = "image/png,image/jpeg,image/webp,image/gif";
const DEFAULT_MAX_SIZE = 10 * 1024 * 1024;

/** The crop window's share of the stage. Matches `inset-[7.5%]` in styles. */
const WINDOW = 0.85;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.1;
/** A pointer that moves less than this, in CSS px, is a click, not a drag. */
const CLICK_SLOP = 4;
/** How far an arrow key moves the picture, in CSS px; five times with Shift. */
const KEY_STEP = 10;

const DEFAULT_MESSAGES = {
  upload: "Upload photo",
  replace: "Replace photo",
  remove: "Remove photo",
  cropTitle: "Crop your photo",
  cropHint:
    "Drag the photo or use the arrow keys to move it, and zoom to fit. Click a point to centre it.",
  position: "Photo position",
  zoom: "Zoom",
  zoomOut: "Zoom out",
  zoomIn: "Zoom in",
  save: "Save",
  cancel: "Cancel",
  updated: "Picture updated",
  removed: "Picture removed",
  typeError: "That file type isn't supported. Choose an image.",
  sizeError: (limit: string): string => `That file is larger than ${limit}.`,
  readError: "That file couldn't be opened as an image.",
} satisfies Required<Omit<IAvatarEditorMessages, "trigger">>;

type Messages = typeof DEFAULT_MESSAGES & { readonly trigger: string };

/** A picked file, decoded and waiting to be cropped. */
interface IPending {
  readonly url: string;
  readonly image: HTMLImageElement;
}

/** The crop: the centre of the window in image pixels, and the zoom. */
interface ICrop {
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
}

const clamp = (value: number, low: number, high: number): number =>
  Math.min(Math.max(value, low), Math.max(low, high));

/** The side of the square the window shows, in image pixels. */
const sideOf = (image: HTMLImageElement, zoom: number): number =>
  Math.min(image.naturalWidth, image.naturalHeight) / zoom;

/** Keeps the window inside the picture. */
const constrain = (image: HTMLImageElement, crop: ICrop): ICrop => {
  const zoom = clamp(crop.zoom, MIN_ZOOM, MAX_ZOOM);
  const half = sideOf(image, zoom) / 2;
  return {
    zoom,
    x: clamp(crop.x, half, image.naturalWidth - half),
    y: clamp(crop.y, half, image.naturalHeight - half),
  };
};

/** Draws the window into a square canvas and returns it as a file. */
const render = (
  image: HTMLImageElement,
  crop: ICrop,
  size: number,
  type: string,
): Promise<File | null> =>
  new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    if (context === null) {
      resolve(null);
      return;
    }
    const side = sideOf(image, crop.zoom);
    context.imageSmoothingQuality = "high";
    context.drawImage(
      image,
      crop.x - side / 2,
      crop.y - side / 2,
      side,
      side,
      0,
      0,
      size,
      size,
    );
    canvas.toBlob(
      (blob) => {
        const extension = type.split("/")[1] ?? "png";
        resolve(
          blob === null
            ? null
            : new File([blob], `avatar.${extension}`, { type: blob.type }),
        );
      },
      type,
      0.92,
    );
  });

interface ICropDialogProps {
  readonly pending: IPending | null;
  readonly shape: IAvatarEditorProps["shape"];
  readonly messages: Messages;
  readonly onCancel: () => void;
  readonly onSave: (crop: ICrop) => Promise<void>;
}

/** The dialog with the crop stage, the zoom row and Save and Cancel. */
const CropDialog = ({
  pending,
  shape,
  messages,
  onCancel,
  onSave,
}: ICropDialogProps): ReactElement => {
  const slots = avatarEditorStyles({ shape });
  const ids = useId();
  const hintId = `${ids}-hint`;
  const zoomId = `${ids}-zoom`;

  const [crop, setCrop] = useState<ICrop | null>(null);
  const [stageSize, setStageSize] = useState(0);
  const [saving, setSaving] = useState(false);

  // A new picture starts zoomed out and centred.
  const [shownUrl, setShownUrl] = useState<string | null>(null);
  if (pending !== null && pending.url !== shownUrl) {
    setShownUrl(pending.url);
    setCrop({
      x: pending.image.naturalWidth / 2,
      y: pending.image.naturalHeight / 2,
      zoom: MIN_ZOOM,
    });
  }

  // The stage is as wide as the dialog allows, so it is measured.
  const observer = useRef<ResizeObserver | null>(null);
  const stageRef = useCallback((node: HTMLDivElement | null): void => {
    observer.current?.disconnect();
    if (node === null) return;
    setStageSize(node.clientWidth);
    observer.current = new ResizeObserver(() => {
      setStageSize(node.clientWidth);
    });
    observer.current.observe(node);
  }, []);
  useEffect(() => () => observer.current?.disconnect(), []);

  const image = pending?.image ?? null;
  // CSS pixels per image pixel.
  const scale =
    image !== null && crop !== null && stageSize > 0
      ? (stageSize * WINDOW) / sideOf(image, crop.zoom)
      : 0;

  const update = (next: ICrop): void => {
    if (image !== null) setCrop(constrain(image, next));
  };

  const drag = useRef<{
    readonly startX: number;
    readonly startY: number;
    readonly crop: ICrop;
    moved: boolean;
  } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (crop === null || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      crop,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    const start = drag.current;
    if (start === null || scale === 0) return;
    const dx = event.clientX - start.startX;
    const dy = event.clientY - start.startY;
    if (!start.moved && Math.hypot(dx, dy) < CLICK_SLOP) return;
    start.moved = true;
    update({
      ...start.crop,
      x: start.crop.x - dx / scale,
      y: start.crop.y - dy / scale,
    });
  };

  /*
   * A press without a drag centres the window on that point, so a single
   * click does everything a drag does (2.5.7).
   */
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>): void => {
    const start = drag.current;
    drag.current = null;
    if (start === null || start.moved || crop === null || scale === 0) return;
    const box = event.currentTarget.getBoundingClientRect();
    update({
      ...crop,
      x: crop.x + (event.clientX - (box.left + box.width / 2)) / scale,
      y: crop.y + (event.clientY - (box.top + box.height / 2)) / scale,
    });
  };

  const zoomBy = (delta: number): void => {
    if (crop !== null) update({ ...crop, zoom: crop.zoom + delta });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (crop === null || scale === 0) return;
    const step = (KEY_STEP * (event.shiftKey ? 5 : 1)) / scale;
    const moves: Record<string, readonly [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const move = moves[event.key];
    if (move !== undefined) {
      // Moving the picture left shows more of its right side.
      update({ ...crop, x: crop.x - move[0], y: crop.y - move[1] });
    } else if (event.key === "+" || event.key === "=") {
      zoomBy(ZOOM_STEP);
    } else if (event.key === "-" || event.key === "_") {
      zoomBy(-ZOOM_STEP);
    } else {
      return;
    }
    event.preventDefault();
  };

  const handleSave = async (): Promise<void> => {
    if (crop === null) return;
    setSaving(true);
    try {
      await onSave(crop);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      size="sm"
      open={pending !== null}
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
      dismissOnBackdropClick={false}
      title={messages.cropTitle}
    >
      <div className={slots.dialogBody()}>
        <p id={hintId} className={slots.hint()}>
          {messages.cropHint}
        </p>
        <div
          ref={stageRef}
          role="group"
          aria-label={messages.position}
          aria-describedby={hintId}
          tabIndex={0}
          className={slots.stage()}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onKeyDown={handleKeyDown}
          data-avatar-crop-stage=""
        >
          {pending !== null && image !== null && crop !== null && scale > 0 ? (
            <img
              src={pending.url}
              alt=""
              draggable={false}
              className={slots.image()}
              style={{
                width: image.naturalWidth * scale,
                height: image.naturalHeight * scale,
                left: stageSize / 2 - crop.x * scale,
                top: stageSize / 2 - crop.y * scale,
              }}
            />
          ) : null}
          <span aria-hidden="true" className={slots.mask()} />
        </div>
        <div className={slots.zoomRow()}>
          <Button
            iconOnly
            intent="ghost"
            size="sm"
            startIcon={ZoomOut}
            aria-label={messages.zoomOut}
            disabled={crop === null || crop.zoom <= MIN_ZOOM}
            onClick={() => {
              zoomBy(-ZOOM_STEP * 2);
            }}
          />
          <label htmlFor={zoomId} className="sr-only">
            {messages.zoom}
          </label>
          <input
            id={zoomId}
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.01}
            value={crop?.zoom ?? MIN_ZOOM}
            aria-valuetext={`${String(Math.round((crop?.zoom ?? 1) * 100))}%`}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              if (crop !== null)
                update({ ...crop, zoom: Number(event.target.value) });
            }}
            className={slots.zoom()}
          />
          <Button
            iconOnly
            intent="ghost"
            size="sm"
            startIcon={ZoomIn}
            aria-label={messages.zoomIn}
            disabled={crop === null || crop.zoom >= MAX_ZOOM}
            onClick={() => {
              zoomBy(ZOOM_STEP * 2);
            }}
          />
        </div>
        <div className={slots.actions()}>
          <Button
            intent="secondary"
            text={messages.cancel}
            onClick={onCancel}
          />
          <Button
            text={messages.save}
            loading={saving}
            onClick={() => {
              void handleSave();
            }}
          />
        </div>
      </div>
    </Modal>
  );
};

/**
 * Lets a user change their picture: an avatar that opens a menu to upload,
 * replace or remove a photo, with a dialog to crop and zoom a new one before
 * it is saved. The app receives the cropped square as a `File` and uploads
 * it.
 *
 * @remarks
 * ### Why it is a separate component from `Avatar`
 *
 * `Avatar` is a picture with nothing to operate, and it appears in lists,
 * headers and comments where it must stay that way. The editor is a control:
 * a button, a menu, a file picker and a dialog. Keeping them apart keeps
 * `Avatar` small and non-interactive.
 *
 * ### Why it can be controlled or uncontrolled
 *
 * Controlled, with `src` and `onImageChange`, the app uploads the file it
 * receives and sets `src` to the stored URL, so the avatar never shows a
 * picture the server rejected. Uncontrolled, with `defaultSrc`, the editor
 * shows the cropped picture itself from an object URL and still reports the
 * file. Both go through `useControllableState`.
 *
 * ### Why the crop is done in the browser
 *
 * Every upload then arrives as the same small square, `outputSize` pixels
 * wide, whatever the user picked: a 12-megapixel phone photo becomes a 512px
 * PNG before it is sent. The file is checked against `accept` and `maxSize`
 * with `FileUpload`'s own `validateFiles` first, and the app should check it
 * again on the server.
 *
 * ### Why a click centres the picture
 *
 * Dragging is the obvious way to move the photo, but 2.5.7 asks for a way
 * that needs no drag. A click on a point centres the window on it, the arrow
 * keys move it, and the zoom has buttons as well as a slider.
 *
 * @example
 * ```tsx
 * <AvatarEditor
 *   name="Ada Lovelace"
 *   src={user.avatarUrl}
 *   onImageChange={async (file) => setAvatarUrl(await upload(file))}
 * />
 * ```
 *
 * @a11y The trigger is a `DropdownMenu` button with a decorative `Avatar`
 * inside, named "Change picture for `name`", with the menu keyboard behaviour.
 * Upload opens the native file picker. The crop dialog is a `Modal` named by
 * its heading; its crop area is a focusable group moved with the arrow keys
 * (Shift for larger steps) and zoomed with + and -, and the zoom is also a
 * labelled native slider and two buttons. Escape or Cancel closes it, and
 * focus returns to the trigger. A rejected file shows a visible error in an
 * always-mounted live region; a save or removal is announced. WCAG 1.1.1,
 * 1.3.1, 1.4.3, 1.4.10, 1.4.11, 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.5.7, 2.5.8,
 * 3.3.1, 4.1.2, 4.1.3.
 *
 * @see packages/ui/src/components/forms/avatarEditor/AvatarEditorSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/AvatarEditor.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/AvatarEditor.mdx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/AvatarEditorAccessibility.mdx
 * @see packages/ui/src/components/content/avatar/AvatarSpec.yaml
 *
 * @public
 */
const AvatarEditor = ({
  name,
  src: srcProp,
  defaultSrc = null,
  onImageChange,
  accept = DEFAULT_ACCEPT,
  maxSize = DEFAULT_MAX_SIZE,
  outputSize = 512,
  outputType = "image/png",
  allowRemove = true,
  size = "lg",
  shape,
  disabled,
  messages: messagesProp,
  className,
}: IAvatarEditorProps): ReactElement => {
  const messages: Messages = {
    ...DEFAULT_MESSAGES,
    trigger: `Change picture for ${name}`,
    ...messagesProp,
  };
  const slots = avatarEditorStyles({ shape });

  const [src, setSrc] = useControllableState<string | null>({
    value: srcProp,
    defaultValue: defaultSrc,
  });
  const controlled = srcProp !== undefined;

  const [pending, setPending] = useState<IPending | null>(null);
  const [error, setError] = useState("");
  // Alternates a trailing space so the same message is announced twice.
  const [status, setStatus] = useState("");
  const announce = (text: string): void => {
    setStatus((previous) => (previous === text ? `${text}\u00a0` : text));
  };

  const inputRef = useRef<HTMLInputElement>(null);

  // Object URLs this editor made: the picked file, and an uncontrolled preview.
  const previewUrl = useRef<string | null>(null);
  const pendingUrl = useRef<string | null>(null);
  const setPreview = (url: string | null): void => {
    if (previewUrl.current !== null) URL.revokeObjectURL(previewUrl.current);
    previewUrl.current = url;
  };
  const clearPending = (): void => {
    if (pendingUrl.current !== null) URL.revokeObjectURL(pendingUrl.current);
    pendingUrl.current = null;
    setPending(null);
  };
  useEffect(
    () => () => {
      if (previewUrl.current !== null) URL.revokeObjectURL(previewUrl.current);
      if (pendingUrl.current !== null) URL.revokeObjectURL(pendingUrl.current);
    },
    [],
  );

  const handleFile = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    // Cleared, so choosing the same file again still fires `change`.
    event.target.value = "";
    if (file === undefined) return;

    const { rejected } = validateFiles([file], { accept, maxSize });
    const reason = rejected[0]?.reason;
    if (reason !== undefined) {
      setError(
        reason === "size"
          ? messages.sizeError(formatBytes(maxSize))
          : messages.typeError,
      );
      return;
    }

    setError("");
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      pendingUrl.current = url;
      setPending({ url, image });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError(messages.readError);
    };
    image.src = url;
  };

  const handleSave = async (crop: ICrop): Promise<void> => {
    if (pending === null) return;
    const file = await render(pending.image, crop, outputSize, outputType);
    if (file === null) {
      setError(messages.readError);
      clearPending();
      return;
    }
    if (!controlled) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      setSrc(url);
    }
    onImageChange?.(file);
    clearPending();
    announce(messages.updated);
  };

  const handleRemove = (): void => {
    setError("");
    if (!controlled) {
      setPreview(null);
      setSrc(null);
    }
    onImageChange?.(null);
    announce(messages.removed);
  };

  const hasPicture = src !== null && src !== "";

  return (
    <div className={slots.root({ class: className })}>
      <DropdownMenu
        label={messages.trigger}
        disabled={disabled === true}
        trigger={
          <>
            <Avatar
              decorative
              name={name}
              {...(hasPicture ? { src } : {})}
              {...(shape === undefined ? {} : { shape })}
              size={size}
            />
            <span className={slots.badge()}>
              <Icon icon={Camera} size="sm" />
            </span>
          </>
        }
        triggerClassName={slots.trigger()}
      >
        <MenuItem
          icon={Upload}
          onSelect={() => {
            inputRef.current?.click();
          }}
        >
          {hasPicture ? messages.replace : messages.upload}
        </MenuItem>
        {hasPicture && allowRemove ? (
          <MenuItem icon={Trash2} intent="danger" onSelect={handleRemove}>
            {messages.remove}
          </MenuItem>
        ) : null}
      </DropdownMenu>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        tabIndex={-1}
        onChange={handleFile}
        data-avatar-editor-input=""
      />

      <p aria-live="polite" className={slots.error()}>
        {error}
      </p>
      <span role="status" className={slots.status()}>
        {status}
      </span>

      <CropDialog
        pending={pending}
        shape={shape}
        messages={messages}
        onCancel={clearPending}
        onSave={handleSave}
      />
    </div>
  );
};

export { AvatarEditor };
