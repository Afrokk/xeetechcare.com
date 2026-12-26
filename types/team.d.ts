import type { IconName } from '@/utils/icons';

export interface TeamMember {
  id: string;
  name: string;
  image: string;
  links: {
    label: string;
    icon: IconName;
    url: string;
  }[];
}

export interface TeamData {
  team: TeamMember[];
}
