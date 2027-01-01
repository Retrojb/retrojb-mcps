/*
 * The default words of `FileUpload` and `AvatarEditor`, shared by the web and
 * native components so a change to a sentence is made once. Every string can be
 * replaced through the component's `messages` prop.
 */

/** Words of `FileUpload`. */
interface IFileUploadWords {
  readonly button: string;
  readonly drop: string;
  readonly remove: (name: string) => string;
  readonly type: (name: string) => string;
  readonly size: (name: string, max: string) => string;
  readonly count: (name: string, max: number) => string;
}

const fileUploadWords = (multiple: boolean): IFileUploadWords => ({
  button: multiple ? "Choose files" : "Choose file",
  drop: multiple ? "or drag them here" : "or drag it here",
  remove: (name) => `Remove ${name}`,
  type: (name) => `${name} is not an accepted file type.`,
  size: (name, max) => `${name} is larger than ${max}.`,
  count: (name, max) =>
    `${name} was not added: the limit is ${String(max)} files.`,
});

/** Words of `AvatarEditor`, with the crop dialog's, which the phone does not use. */
interface IAvatarEditorWords {
  readonly upload: string;
  readonly replace: string;
  readonly remove: string;
  readonly cropTitle: string;
  readonly cropHint: string;
  readonly position: string;
  readonly zoom: string;
  readonly zoomOut: string;
  readonly zoomIn: string;
  readonly save: string;
  readonly cancel: string;
  readonly updated: string;
  readonly removed: string;
  readonly typeError: string;
  readonly sizeError: (limit: string) => string;
  readonly readError: string;
}

const AVATAR_EDITOR_WORDS: IAvatarEditorWords = {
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
  sizeError: (limit) => `That file is larger than ${limit}.`,
  readError: "That file couldn't be opened as an image.",
};

/** The avatar editor's default `accept` and size limit. */
const AVATAR_EDITOR_ACCEPT = "image/png,image/jpeg,image/webp,image/gif";
const AVATAR_EDITOR_MAX_SIZE = 10 * 1024 * 1024;

export {
  AVATAR_EDITOR_ACCEPT,
  AVATAR_EDITOR_MAX_SIZE,
  AVATAR_EDITOR_WORDS,
  fileUploadWords,
};
export type { IAvatarEditorWords, IFileUploadWords };
