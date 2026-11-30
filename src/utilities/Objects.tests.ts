import { describe, expect, it } from "vitest"
import { deepMerge } from "#utilities/Objects.ts"

type SampleConfig = {
	name?: string | undefined
	tags?: Array<string>
	options?: {
		enabled?: boolean | undefined
		level?: number | undefined
		groups?: Array<string>
		nested?: { groups?: Array<string>; level?: number }
	}
	overrides?: Array<{ files: Array<string>; level?: number }>
}

it("returns a copy of the source when there are no overrides", () => {
	const source: SampleConfig = { name: "source", tags: ["a"] }
	const merged = deepMerge(source, {})

	expect(merged).toEqual(source)
	expect(merged).not.toBe(source)
})

it("adds properties that are missing in the source", () => {
	const source: SampleConfig = { name: "source" }
	const merged = deepMerge(source, { tags: ["a"] })

	expect(merged).toEqual({ name: "source", tags: ["a"] })
})

it("keeps properties that are missing in the overrides", () => {
	const source: SampleConfig = { name: "source", tags: ["a"] }
	const merged = deepMerge(source, { name: "override" })

	expect(merged).toEqual({ name: "override", tags: ["a"] })
})

describe("primitive values", () => {
	it("replaces the source value with the override value", () => {
		const source: SampleConfig = { name: "source" }
		const merged = deepMerge(source, { name: "override" })

		expect(merged).toEqual({ name: "override" })
	})

	it("keeps the source value when the override value is undefined", () => {
		const source: SampleConfig = { name: "source" }
		const merged = deepMerge(source, { name: undefined })

		expect(merged).toEqual({ name: "source" })
	})

	it("keeps the source value when a nested override value is undefined", () => {
		const source: SampleConfig = { options: { enabled: true, level: 1 } }
		const merged = deepMerge(source, { options: { level: undefined } })

		expect(merged).toEqual({ options: { enabled: true, level: 1 } })
	})
})

describe("top-level arrays", () => {
	it("appends the override array to the source array", () => {
		const source: SampleConfig = { tags: ["a", "b"] }
		const merged = deepMerge(source, { tags: ["c"] })

		expect(merged).toEqual({ tags: ["a", "b", "c"] })
	})

	it("keeps the source array when the override array is empty", () => {
		const source: SampleConfig = { tags: ["a"] }
		const merged = deepMerge(source, { tags: [] })

		expect(merged).toEqual({ tags: ["a"] })
	})

	it("keeps duplicate items", () => {
		const source: SampleConfig = { tags: ["a"] }
		const merged = deepMerge(source, { tags: ["a"] })

		expect(merged).toEqual({ tags: ["a", "a"] })
	})

	it("keeps object items separate instead of merging them", () => {
		const source: SampleConfig = { overrides: [{ files: ["a.ts"], level: 1 }] }
		const merged = deepMerge(source, { overrides: [{ files: ["b.ts"] }] })

		expect(merged).toEqual({
			overrides: [{ files: ["a.ts"], level: 1 }, { files: ["b.ts"] }],
		})
	})
})

describe("nested objects", () => {
	it("merges them recursively", () => {
		const source: SampleConfig = { options: { enabled: true, level: 1 } }
		const merged = deepMerge(source, { options: { level: 2 } })

		expect(merged).toEqual({ options: { enabled: true, level: 2 } })
	})

	it("merges them at any depth", () => {
		const source: SampleConfig = {
			options: { enabled: true, nested: { level: 1, groups: ["a"] } },
		}
		const merged = deepMerge(source, { options: { nested: { level: 2 } } })

		expect(merged).toEqual({
			options: { enabled: true, nested: { level: 2, groups: ["a"] } },
		})
	})
})

describe("nested arrays", () => {
	it("replaces the source array with the override array", () => {
		const source: SampleConfig = { options: { enabled: true, groups: ["a", "b"] } }
		const merged = deepMerge(source, { options: { groups: ["c"] } })

		expect(merged).toEqual({ options: { enabled: true, groups: ["c"] } })
	})

	it("replaces the source array with an empty override array", () => {
		const source: SampleConfig = { options: { groups: ["a", "b"] } }
		const merged = deepMerge(source, { options: { groups: [] } })

		expect(merged).toEqual({ options: { groups: [] } })
	})

	it("replaces them at any depth", () => {
		const source: SampleConfig = { options: { nested: { groups: ["a", "b"] } } }
		const merged = deepMerge(source, { options: { nested: { groups: ["c"] } } })

		expect(merged).toEqual({ options: { nested: { groups: ["c"] } } })
	})

	it("keeps the source array when the nested override does not mention it", () => {
		const source: SampleConfig = { options: { groups: ["a"], level: 1 } }
		const merged = deepMerge(source, { options: { level: 2 } })

		expect(merged).toEqual({ options: { groups: ["a"], level: 2 } })
	})
})

describe("immutability", () => {
	it("does not mutate the source", () => {
		const source: SampleConfig = {
			tags: ["a"],
			options: { groups: ["a"], level: 1 },
		}
		deepMerge(source, { tags: ["b"], options: { groups: ["b"], level: 2 } })

		expect(source).toEqual({
			tags: ["a"],
			options: { groups: ["a"], level: 1 },
		})
	})

	it("does not mutate the overrides", () => {
		const source: SampleConfig = { tags: ["a"], options: { groups: ["a"] } }
		const overrides: SampleConfig = {
			tags: ["b"],
			options: { groups: ["b"], level: 2 },
		}
		deepMerge(source, overrides)

		expect(overrides).toEqual({
			tags: ["b"],
			options: { groups: ["b"], level: 2 },
		})
	})
})
