export function oxlintNoUnusedVarsOptions(
	options: {
		allowUsingIgnorableNames?: boolean
	} = {},
): OxlintNoUnusedVarsOptions {
	return {
		args: "all",
		argsIgnorePattern: "^_[A-Za-z0-9]",
		caughtErrors: "all",
		caughtErrorsIgnorePattern: "^_[A-Za-z0-9]",
		destructuredArrayIgnorePattern: "^_[A-Za-z0-9]",
		fix: { imports: "safe-fix", variables: "suggestion" },
		reportUsedIgnorePattern: options.allowUsingIgnorableNames !== true,
		reportVarsOnlyUsedAsTypes: true,
		varsIgnorePattern: "^_[A-Za-z0-9]",
	}
}

type OxlintNoUnusedVarsOptions = {
	args?: "after-used" | "all" | "none"
	argsIgnorePattern?: string
	caughtErrors?: "all" | "none"
	caughtErrorsIgnorePattern?: string
	destructuredArrayIgnorePattern?: string
	fix?: {
		imports?: "off" | "suggestion" | "fix" | "safe-fix"
		variables?: "off" | "suggestion" | "fix" | "safe-fix"
	}
	ignoreClassWithStaticInitBlock?: boolean
	ignoreRestSiblings?: boolean
	ignoreUsingDeclarations?: boolean
	reportUsedIgnorePattern?: boolean
	reportVarsOnlyUsedAsTypes?: boolean
	vars?: "all" | "local"
	varsIgnorePattern?: string
}
