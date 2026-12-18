import { modules, type Concept } from "./curriculum.ts"

/**
 * Maps V1's zero-based, section-flattened lesson indexes to permanent lesson IDs.
 *
 * This is a historical migration crosswalk. Do not regenerate it from a future
 * curriculum order or change its entries after release.
 */
export type V1LessonLocation = Readonly<{
  moduleId: string
  lessonIndex: number
  lessonId: string
}>

export const v1LessonIdCrosswalk: readonly V1LessonLocation[] = [
  { moduleId: "cloud-concepts", lessonIndex: 0, lessonId: "az900-cloud-computing" },
  { moduleId: "cloud-concepts", lessonIndex: 1, lessonId: "az900-consumption-based-model" },
  { moduleId: "cloud-concepts", lessonIndex: 2, lessonId: "az900-shared-responsibility" },
  { moduleId: "cloud-concepts", lessonIndex: 3, lessonId: "az900-iaas-paas-saas-responsibility" },
  { moduleId: "cloud-concepts", lessonIndex: 4, lessonId: "az900-public-cloud" },
  { moduleId: "cloud-concepts", lessonIndex: 5, lessonId: "az900-private-cloud" },
  { moduleId: "cloud-concepts", lessonIndex: 6, lessonId: "az900-hybrid-cloud" },
  { moduleId: "cloud-concepts", lessonIndex: 7, lessonId: "az900-multicloud" },
  { moduleId: "cloud-concepts", lessonIndex: 8, lessonId: "az900-resource-type-and-settings" },
  { moduleId: "cloud-concepts", lessonIndex: 9, lessonId: "az900-consumption-and-maintenance" },
  { moduleId: "cloud-concepts", lessonIndex: 10, lessonId: "az900-geography-traffic-and-billing-zones" },
  { moduleId: "cloud-concepts", lessonIndex: 11, lessonId: "az900-subscription-type-and-azure-marketplace" },
  { moduleId: "cloud-concepts", lessonIndex: 12, lessonId: "az900-azure-pricing-calculator" },
  { moduleId: "cloud-concepts", lessonIndex: 13, lessonId: "az900-microsoft-cost-management" },
  { moduleId: "cloud-concepts", lessonIndex: 14, lessonId: "az900-resource-tags" },
  { moduleId: "cloud-concepts", lessonIndex: 15, lessonId: "az900-reservations" },
  { moduleId: "cloud-concepts", lessonIndex: 16, lessonId: "az900-azure-savings-plan-for-compute" },
  { moduleId: "cloud-concepts", lessonIndex: 17, lessonId: "az900-spot-pricing" },
  { moduleId: "cloud-concepts", lessonIndex: 18, lessonId: "az900-high-availability" },
  { moduleId: "cloud-concepts", lessonIndex: 19, lessonId: "az900-vertical-and-horizontal-scalability" },
  { moduleId: "cloud-concepts", lessonIndex: 20, lessonId: "az900-reliability" },
  { moduleId: "cloud-concepts", lessonIndex: 21, lessonId: "az900-performance-and-cost-predictability" },
  { moduleId: "cloud-concepts", lessonIndex: 22, lessonId: "az900-security-and-governance" },
  { moduleId: "cloud-concepts", lessonIndex: 23, lessonId: "az900-management-of-and-in-the-cloud" },
  { moduleId: "cloud-concepts", lessonIndex: 24, lessonId: "az900-sustainability" },
  { moduleId: "azure-architecture", lessonIndex: 0, lessonId: "az900-azure-datacenters" },
  { moduleId: "azure-architecture", lessonIndex: 1, lessonId: "az900-azure-regions" },
  { moduleId: "azure-architecture", lessonIndex: 2, lessonId: "az900-availability-zones" },
  { moduleId: "azure-architecture", lessonIndex: 3, lessonId: "az900-zonal-zone-redundant-and-non-regional-services" },
  { moduleId: "azure-architecture", lessonIndex: 4, lessonId: "az900-region-pairs" },
  { moduleId: "azure-architecture", lessonIndex: 5, lessonId: "az900-sovereign-regions" },
  { moduleId: "azure-architecture", lessonIndex: 6, lessonId: "az900-azure-resources" },
  { moduleId: "azure-architecture", lessonIndex: 7, lessonId: "az900-resource-groups" },
  { moduleId: "azure-architecture", lessonIndex: 8, lessonId: "az900-azure-subscriptions" },
  { moduleId: "azure-architecture", lessonIndex: 9, lessonId: "az900-management-groups" },
  { moduleId: "azure-architecture", lessonIndex: 10, lessonId: "az900-azure-hierarchy" },
  { moduleId: "azure-services", lessonIndex: 0, lessonId: "az900-azure-virtual-machines" },
  { moduleId: "azure-services", lessonIndex: 1, lessonId: "az900-vm-size-families-and-resources" },
  { moduleId: "azure-services", lessonIndex: 2, lessonId: "az900-virtual-machine-scale-sets" },
  { moduleId: "azure-services", lessonIndex: 3, lessonId: "az900-availability-sets" },
  { moduleId: "azure-services", lessonIndex: 4, lessonId: "az900-azure-container-instances" },
  { moduleId: "azure-services", lessonIndex: 5, lessonId: "az900-container-apps-and-aks" },
  { moduleId: "azure-services", lessonIndex: 6, lessonId: "az900-azure-functions" },
  { moduleId: "azure-services", lessonIndex: 7, lessonId: "az900-azure-app-service" },
  { moduleId: "azure-services", lessonIndex: 8, lessonId: "az900-choosing-a-hosting-option" },
  { moduleId: "azure-services", lessonIndex: 9, lessonId: "az900-azure-ai-services-and-azure-openai" },
  { moduleId: "azure-services", lessonIndex: 10, lessonId: "az900-azure-machine-learning" },
  { moduleId: "azure-services", lessonIndex: 11, lessonId: "az900-iot-hub-iot-central-iot-edge" },
  { moduleId: "azure-services", lessonIndex: 12, lessonId: "az900-agentic-ai-pattern" },
  { moduleId: "azure-services", lessonIndex: 13, lessonId: "az900-virtual-networks-and-subnets" },
  { moduleId: "azure-services", lessonIndex: 14, lessonId: "az900-public-and-private-endpoints" },
  { moduleId: "azure-services", lessonIndex: 15, lessonId: "az900-network-security-groups" },
  { moduleId: "azure-services", lessonIndex: 16, lessonId: "az900-user-defined-routes" },
  { moduleId: "azure-services", lessonIndex: 17, lessonId: "az900-vnet-peering-and-basic-access" },
  { moduleId: "azure-services", lessonIndex: 18, lessonId: "az900-vpn-gateway" },
  { moduleId: "azure-services", lessonIndex: 19, lessonId: "az900-policy-based-and-route-based-vpns" },
  { moduleId: "azure-services", lessonIndex: 20, lessonId: "az900-vpn-high-availability" },
  { moduleId: "azure-services", lessonIndex: 21, lessonId: "az900-azure-expressroute" },
  { moduleId: "azure-services", lessonIndex: 22, lessonId: "az900-global-reach-and-bgp" },
  { moduleId: "azure-services", lessonIndex: 23, lessonId: "az900-azure-dns" },
  { moduleId: "azure-services", lessonIndex: 24, lessonId: "az900-storage-accounts-and-types" },
  { moduleId: "azure-services", lessonIndex: 25, lessonId: "az900-blob-storage" },
  { moduleId: "azure-services", lessonIndex: 26, lessonId: "az900-azure-files" },
  { moduleId: "azure-services", lessonIndex: 27, lessonId: "az900-queues-disks-and-tables" },
  { moduleId: "azure-services", lessonIndex: 28, lessonId: "az900-hot-cool-cold-and-archive-tiers" },
  { moduleId: "azure-services", lessonIndex: 29, lessonId: "az900-lrs-and-zrs" },
  { moduleId: "azure-services", lessonIndex: 30, lessonId: "az900-grs-gzrs-ra-grs-ra-gzrs" },
  { moduleId: "azure-services", lessonIndex: 31, lessonId: "az900-azcopy" },
  { moduleId: "azure-services", lessonIndex: 32, lessonId: "az900-azure-storage-explorer" },
  { moduleId: "azure-services", lessonIndex: 33, lessonId: "az900-azure-file-sync" },
  { moduleId: "azure-services", lessonIndex: 34, lessonId: "az900-azure-migrate" },
  { moduleId: "azure-services", lessonIndex: 35, lessonId: "az900-azure-data-box" },
  { moduleId: "governance-security", lessonIndex: 0, lessonId: "az900-azure-portal" },
  { moduleId: "governance-security", lessonIndex: 1, lessonId: "az900-azure-cloud-shell" },
  { moduleId: "governance-security", lessonIndex: 2, lessonId: "az900-azure-cli-and-azure-powershell" },
  { moduleId: "governance-security", lessonIndex: 3, lessonId: "az900-azure-arc" },
  { moduleId: "governance-security", lessonIndex: 4, lessonId: "az900-azure-resource-manager" },
  { moduleId: "governance-security", lessonIndex: 5, lessonId: "az900-arm-templates-and-bicep" },
  { moduleId: "governance-security", lessonIndex: 6, lessonId: "az900-azure-advisor" },
  { moduleId: "governance-security", lessonIndex: 7, lessonId: "az900-azure-status-service-health-and-resource-health" },
  { moduleId: "governance-security", lessonIndex: 8, lessonId: "az900-azure-monitor" },
  { moduleId: "governance-security", lessonIndex: 9, lessonId: "az900-log-analytics-and-alerts" },
  { moduleId: "governance-security", lessonIndex: 10, lessonId: "az900-application-insights" },
  { moduleId: "governance-security", lessonIndex: 11, lessonId: "az900-microsoft-purview" },
  { moduleId: "governance-security", lessonIndex: 12, lessonId: "az900-azure-policy" },
  { moduleId: "governance-security", lessonIndex: 13, lessonId: "az900-policy-initiatives-and-guardrails" },
  { moduleId: "governance-security", lessonIndex: 14, lessonId: "az900-resource-locks" },
  { moduleId: "governance-security", lessonIndex: 15, lessonId: "az900-service-trust-portal" },
  { moduleId: "governance-security", lessonIndex: 16, lessonId: "az900-microsoft-entra-id" },
  { moduleId: "governance-security", lessonIndex: 17, lessonId: "az900-microsoft-entra-domain-services" },
  { moduleId: "governance-security", lessonIndex: 18, lessonId: "az900-single-sign-on" },
  { moduleId: "governance-security", lessonIndex: 19, lessonId: "az900-multifactor-authentication" },
  { moduleId: "governance-security", lessonIndex: 20, lessonId: "az900-passwordless-authentication" },
  { moduleId: "governance-security", lessonIndex: 21, lessonId: "az900-external-identities" },
  { moduleId: "governance-security", lessonIndex: 22, lessonId: "az900-conditional-access" },
  { moduleId: "governance-security", lessonIndex: 23, lessonId: "az900-azure-rbac" },
  { moduleId: "governance-security", lessonIndex: 24, lessonId: "az900-zero-trust" },
  { moduleId: "governance-security", lessonIndex: 25, lessonId: "az900-defense-in-depth" },
  { moduleId: "governance-security", lessonIndex: 26, lessonId: "az900-encryption-at-rest-and-in-transit" },
  { moduleId: "governance-security", lessonIndex: 27, lessonId: "az900-azure-key-vault" },
  { moduleId: "governance-security", lessonIndex: 28, lessonId: "az900-microsoft-defender-for-cloud" },
  { moduleId: "governance-security", lessonIndex: 29, lessonId: "az900-assess-secure-and-defend" },
  { moduleId: "governance-security", lessonIndex: 30, lessonId: "az900-secure-score-and-security-alerts" },
]


export type LessonProgressSnapshot = Readonly<{
  currentLessonId?: unknown
  currentLessonIndex?: unknown
  completedLessonIds?: unknown
  completedLessonIndexes?: unknown
}>

export type ResolvedLessonProgress = Readonly<{
  currentLessonId: string
  currentLessonIndex: number
  completedLessonIds: string[]
  completedLessonIndexes: number[]
}>

export function getModuleLessons(moduleId: string): readonly Concept[] {
  return modules.find((module) => module.id === moduleId)?.sections.flatMap(
    (section) => section.concepts,
  ) ?? []
}

/**
 * Resolve saved lesson progress by permanent identity. Numeric positions are
 * accepted only as a V1 migration input; once IDs exist, they are authoritative.
 */
export function resolveLessonProgress(
  moduleId: string,
  saved: LessonProgressSnapshot,
  currentLessons: readonly Pick<Concept, "id">[] = getModuleLessons(moduleId),
): ResolvedLessonProgress {
  const indexById = new Map(currentLessons.map((lesson, index) => [lesson.id, index]))
  const hasCurrentLessonId = Object.prototype.hasOwnProperty.call(saved, "currentLessonId")
  const hasCompletedLessonIds = Object.prototype.hasOwnProperty.call(saved, "completedLessonIds")
  const firstLessonId = currentLessons[0]?.id ?? ""

  let currentLessonId = firstLessonId
  if (hasCurrentLessonId) {
    if (typeof saved.currentLessonId === "string" && indexById.has(saved.currentLessonId)) {
      currentLessonId = saved.currentLessonId
    }
  } else {
    const legacyIndex = Number.isInteger(saved.currentLessonIndex)
      ? Number(saved.currentLessonIndex)
      : 0
    const legacyId = v1LessonIdCrosswalk.find(
      (entry) => entry.moduleId === moduleId && entry.lessonIndex === legacyIndex,
    )?.lessonId
    if (legacyId && indexById.has(legacyId)) currentLessonId = legacyId
  }

  const legacyCompletedIds = Array.isArray(saved.completedLessonIndexes)
    ? saved.completedLessonIndexes.flatMap((index) => {
        if (!Number.isInteger(index)) return []
        const lessonId = v1LessonIdCrosswalk.find(
          (entry) => entry.moduleId === moduleId && entry.lessonIndex === index,
        )?.lessonId
        return lessonId ? [lessonId] : []
      })
    : []
  const requestedCompletedIds = hasCompletedLessonIds
    ? Array.isArray(saved.completedLessonIds)
      ? saved.completedLessonIds.filter((id): id is string => typeof id === "string")
      : []
    : legacyCompletedIds

  const completedLessonIds = [...new Set(requestedCompletedIds.filter((id) => indexById.has(id)))]
    .sort((left, right) => indexById.get(left)! - indexById.get(right)!)
  const completedLessonIndexes = completedLessonIds.map((id) => indexById.get(id)!)
  const currentLessonIndex = indexById.get(currentLessonId) ?? 0

  return {
    currentLessonId,
    currentLessonIndex,
    completedLessonIds,
    completedLessonIndexes,
  }
}
