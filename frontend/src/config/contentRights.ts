export type ContentRightsStatus =
  | 'Original Learning Space Content'
  | 'Officially Sourced Material'
  | 'Third-Party Material'
  | 'Permission Verified'
  | 'Permission Unverified'
  | 'Restricted / Do Not Publish'
  | 'Removal Requested'

const PUBLISHABLE_STATUSES: ReadonlySet<ContentRightsStatus> = new Set([
  'Original Learning Space Content',
  'Officially Sourced Material',
  'Permission Verified',
])

/**
 * Returns true only when a resource's copyright/permission status is verified
 * for public listing. Permission Unverified, Third-Party Material (without
 * Permission Verified), Restricted / Do Not Publish, and Removal Requested
 * are blocked from public rendering.
 */
export function isPublishableResource(status: ContentRightsStatus): boolean {
  return PUBLISHABLE_STATUSES.has(status)
}

export function filterPublishableResources<T extends { rightsStatus: ContentRightsStatus }>(
  items: readonly T[],
): T[] {
  return items.filter((item) => isPublishableResource(item.rightsStatus))
}
