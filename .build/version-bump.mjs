/**
 * Usage: `npm version <x.y.z> --no-git-tag-version`
 *
 * npm runs this as the "version" lifecycle script. It copies the new version into manifest.json and adds
 * an entry to versions.json (theme version -> minAppVersion from manifest.json). Both files live at the
 * project root.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = join(root, 'manifest.json');
const versionsPath = join(root, 'versions.json');

const targetVersion = process.env.npm_package_version;

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const { minAppVersion } = manifest;
manifest.version = targetVersion;
writeFileSync(manifestPath, JSON.stringify(manifest, null, '\t'));

const versions = JSON.parse(readFileSync(versionsPath, 'utf8'));
versions[targetVersion] = minAppVersion;
writeFileSync(versionsPath, JSON.stringify(versions, null, '\t'));
