import type { OxlintConfig, OxlintOverride } from "oxlint"
import { oxlintNoUnusedVarsOptions } from "#oxlint/OxlintNoUnusedVarsOptions.ts"
import { oxlintRestrictedImportPatterns } from "#oxlint/OxlintRestrictedImportPattern.ts"

/**
 * @see https://oxc.rs/docs/guide/usage/linter/config-file-reference.html
 * @see https://oxc.rs/docs/guide/usage/linter/rules.html
 */
export function oxlintStorybookPreset() {
	return {
		overrides: [overrideDecorators(), overrideStories(), overrideStorybookConfig()],
	} as const satisfies OxlintConfig
}

function overrideDecorators() {
	return {
		files: ["**/src/**/*.decorators.{ts,tsx}"],
		rules: {
			"eslint/complexity": ["warn", { max: 12, variant: "modified" }],
			"eslint/no-restricted-imports": [
				"warn",
				{
					patterns: oxlintRestrictedImportPatterns({
						allowDecorators: true,
						allowFakes: true,
					}),
				},
			],
		},
	} as const satisfies OxlintOverride
}

/**
 * @see https://storybook.js.org/docs/api/csf
 */
function overrideStories() {
	return {
		files: ["**/src/**/*.stories.{ts,tsx}"],
		rules: {
			"eslint/complexity": ["warn", { max: 12, variant: "modified" }],
			"eslint/no-restricted-exports": "off", // Allow default exports of static metadata.
			"eslint/no-restricted-imports": [
				"warn",
				{
					patterns: oxlintRestrictedImportPatterns({
						allowDecorators: true,
						allowFakes: true,
						allowStories: true,
					}),
				},
			],
			"eslint/no-unused-vars": [
				"warn",
				oxlintNoUnusedVarsOptions({
					allowUsingIgnorableNames: true, // Allow leading underscores in stories, which is needed when the story name starts with a digit.
				}),
			],
			"react/rules-of-hooks": "off", // Allow hooks in `render` components.
		},
	} as const satisfies OxlintOverride
}

/**
 * @see https://storybook.js.org/docs/configure
 */
function overrideStorybookConfig() {
	return {
		files: [
			"**/.storybook/main.{ts,tsx}",
			"**/.storybook/manager.{ts,tsx}",
			"**/.storybook/preview.{ts,tsx}",
		],
		rules: {
			"eslint/no-console": "off",
			"eslint/no-restricted-exports": "off", // Allow default exports.
			"eslint/no-restricted-globals": "off", // Allow access to environment variables through `process.env`.
			"eslint/no-restricted-imports": [
				"warn",
				{
					patterns: oxlintRestrictedImportPatterns({
						allowDecorators: true,
						allowFakes: true,
						allowNodejs: true,
						allowRelativePaths: true,
					}),
				},
			],
			"unicorn/filename-case": ["warn", { case: "kebabCase" }],
			"unicorn/no-process-exit": "off",
		},
	} as const satisfies OxlintOverride
}
