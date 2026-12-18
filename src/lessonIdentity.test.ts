import assert from "node:assert/strict"
import test from "node:test"

import { getModuleLessons, resolveLessonProgress, v1LessonIdCrosswalk } from "./lessonIdentity.ts"

test("legacy indexes resolve to their original lesson IDs after new lessons are inserted", () => {
  const resolved = resolveLessonProgress("cloud-concepts", {
    currentLessonIndex: 4,
    completedLessonIndexes: [0, 4],
  })

  assert.equal(resolved.currentLessonId, "az900-public-cloud")
  assert.equal(resolved.currentLessonIndex, 5)
  assert.deepEqual(resolved.completedLessonIds, ["az900-cloud-computing", "az900-public-cloud"])
  assert.deepEqual(resolved.completedLessonIndexes, [0, 5])
})

test("stable IDs override stale numeric compatibility fields", () => {
  const resolved = resolveLessonProgress("cloud-concepts", {
    currentLessonId: "az900-public-cloud",
    currentLessonIndex: 1,
    completedLessonIds: ["az900-public-cloud"],
    completedLessonIndexes: [0],
  })

  assert.equal(resolved.currentLessonIndex, 5)
  assert.deepEqual(resolved.completedLessonIndexes, [5])
})

test("lesson identity survives a curriculum reorder", () => {
  const reordered = [...getModuleLessons("cloud-concepts")].reverse()
  const resolved = resolveLessonProgress("cloud-concepts", {
    currentLessonIndex: 4,
    completedLessonIndexes: [0, 4],
  }, reordered)

  assert.equal(resolved.currentLessonId, "az900-public-cloud")
  assert.equal(resolved.currentLessonIndex, reordered.findIndex((lesson) => lesson.id === "az900-public-cloud"))
  assert.deepEqual(new Set(resolved.completedLessonIds), new Set(["az900-cloud-computing", "az900-public-cloud"]))
  assert.deepEqual(
    resolved.completedLessonIndexes,
    resolved.completedLessonIds.map((id) => reordered.findIndex((lesson) => lesson.id === id)),
  )
})

test("unknown and duplicate stable IDs are discarded deterministically", () => {
  const resolved = resolveLessonProgress("cloud-concepts", {
    currentLessonId: "removed-lesson",
    completedLessonIds: ["az900-cloud-computing", "removed-lesson", "az900-cloud-computing"],
  })

  assert.equal(resolved.currentLessonId, "az900-cloud-computing")
  assert.deepEqual(resolved.completedLessonIds, ["az900-cloud-computing"])
  assert.deepEqual(resolved.completedLessonIndexes, [0])
})

test("the frozen V1 crosswalk still contains the 103 original lesson positions", () => {
  assert.equal(v1LessonIdCrosswalk.length, 103)
})
