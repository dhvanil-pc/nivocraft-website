import { ROUTES } from '@/config/routes';

import { AutomationArt, ConsultingArt, HvacArt, MedSpaArt, WebsiteArt } from './art';

/** Color of a band or tile. Matches the `tone-*` classes in src/styles/site.css. */
export type Tone = 'white' | 'mist' | 'ink' | 'mint' | 'blue' | 'sun' | 'coral' | 'sky' | 'blush';

/** Each service and industry keeps one color and one drawing wherever it appears. */
export const VISUALS: Record<string, { tone: Tone; Art: typeof AutomationArt }> = {
  [ROUTES.service('ai-automation')]: { tone: 'mint', Art: AutomationArt },
  [ROUTES.service('website-development')]: { tone: 'blue', Art: WebsiteArt },
  [ROUTES.service('ai-consulting')]: { tone: 'sun', Art: ConsultingArt },
  [ROUTES.industry('med-spas')]: { tone: 'blush', Art: MedSpaArt },
  [ROUTES.industry('hvac')]: { tone: 'sky', Art: HvacArt },
};
