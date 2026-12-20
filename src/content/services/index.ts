import { type ServiceSlug } from '@/config/routes';
import { type ServiceContent } from '@/types/content';

/**
 * Service page registry. Add one file per service (e.g. ai-receptionist.ts)
 * exporting a ServiceContent object, then list it here. Only "published"
 * entries are routed and indexed. Use the create-service skill.
 */
const SERVICES: readonly ServiceContent[] = [];

export function getPublishedServices(): readonly ServiceContent[] {
  return SERVICES.filter((service) => service.status === 'published');
}

export function getService(slug: ServiceSlug): ServiceContent | undefined {
  return getPublishedServices().find((service) => service.slug === slug);
}
