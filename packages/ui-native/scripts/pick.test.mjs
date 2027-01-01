import assert from "node:assert/strict";
import { test } from "node:test";

import {
  mimeFromName,
  nameFromUri,
} from "../src/components/forms/fileUpload/pick.ts";

test("a MIME type comes from the extension when the system gave none", () => {
  assert.equal(mimeFromName("photo.JPG"), "image/jpeg");
  assert.equal(mimeFromName("a.heic"), "image/heic");
  assert.equal(mimeFromName("notes.txt"), "");
  assert.equal(mimeFromName("noextension"), "");
});

test("a name comes from the last segment of the URI, without the query", () => {
  assert.equal(nameFromUri("file:///cache/IMG_0001.png"), "IMG_0001.png");
  assert.equal(nameFromUri("file:///cache/a%20b.png?x=1"), "a b.png");
});
