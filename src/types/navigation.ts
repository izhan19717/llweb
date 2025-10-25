/**
 * Navigation Types
 */

export interface NavigationSection {
  id: string;
  label: string;
  href: string;
}

export interface NavigationProps {
  sections: NavigationSection[];
}
