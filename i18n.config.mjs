// Config for @microbit/i18n-tools, run without a local install:
//   npx --yes --package @microbit/i18n-tools microbit-i18n download
// with a Crowdin personal access token in CROWDIN_PERSONAL_TOKEN.
//
// Languages the Python Editor ships error messages in. The editor, the stubs
// repo and this fork list the same languages; a new one also needs a case in
// packages/pyright-internal/src/localization/localize.ts.
const languages = [
  "ca",
  "de",
  "es-ES",
  "fr",
  "ga-IE",
  "ja",
  "ko",
  "nl",
  "pl",
  "pt-BR",
  "zh-CN",
  "zh-TW",
  "lol",
];

// Languages that still download unapproved translations; the rest take only
// what a proofreader has approved, with unapproved strings in English. Drop a
// language once the download summary shows nothing unapproved, or after
// trying a download with `--approved-only <id>` and reviewing the diff.
const includeUnapproved = ["zh-CN"];

/** @type {import("@microbit/i18n-tools").Config} */
export default {
  crowdin: {
    project: "microbitorg",
    branch: "new",
    directory: "apps/python-editor-v3",
  },
  languages,
  includeUnapproved,
  // The simplified subset of pyright's messages the editor shows; plain JSON,
  // copied as-is.
  files: [
    {
      crowdinFile: "errors.en.json",
      local:
        "packages/pyright-internal/src/localization/simplified.nls.{lang:lower}.json",
      source:
        "packages/pyright-internal/src/localization/simplified.nls.en-us.json",
    },
  ],
};
