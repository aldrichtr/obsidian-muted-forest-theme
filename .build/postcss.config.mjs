// postcss pipeline. Run with `--config .build` from the project root (see package.json).
// Every path here is resolved from the project root, not from the current directory.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import importGlob from 'postcss-import-ext-glob';
import atImport from 'postcss-import';
import imageInliner from 'postcss-image-inliner';
import settingsInject from './postcss/settings-inject.mjs';
import inlineGoogleFonts from './postcss/inline-google-fonts.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {import('postcss-load-config').Config} */
export default {
  plugins: [
    // 1. Combine: expand each @import-glob into one @import per file (sorted by name), then inline every
    //    local @import into one tree. postcss-import skips a file it has already included (deduped).
    importGlob(),
    atImport(),
    imageInliner({
      assetPaths: [root],
      maxFileSize: 0
    }),
    // 2. Inject: these run on the combined tree (what becomes theme.css), so their marker comments can
    //    live in any source file.
    settingsInject({
      file: path.join(root, '.cache', 'settings.yaml')
    }),
    inlineGoogleFonts({
      cacheDir: path.join(root, '.cache', 'fonts')
    })
  ]
};
