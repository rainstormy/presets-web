export function deepMerge<Source extends object>(
	source: Source,
	overrides: Partial<Source>,
	options?: { appendArrays: boolean },
): Source {
	const appendArrays = options?.appendArrays ?? true
	const merged: Source = { ...source }

	for (const key in overrides) {
		if (Object.hasOwn(overrides, key) && overrides[key] !== undefined) {
			const a = merged[key]
			const b = overrides[key] as Source[typeof key]

			if (appendArrays && Array.isArray(a) && Array.isArray(b)) {
				merged[key] = [...a, ...b] as Source[typeof key]
			} else if (isObject(a) && isObject(b) && !Array.isArray(a) && !Array.isArray(b)) {
				merged[key] = deepMerge(a, b, { appendArrays: false })
			} else {
				merged[key] = b
			}
		}
	}

	return merged
}

function isObject(value: unknown): value is object {
	return typeof value === "object" && value !== null
}
