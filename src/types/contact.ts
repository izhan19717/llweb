/**
 * Contact Form Types
 */

export interface ContactFormData {
  fullName: string;
  email: string;
  companyName: string;
  companySize: string;
  supplierCount: string;
  message?: string;
}

export const companySizeOptions = [
  { value: '<$50M', label: 'Less than $50M' },
  { value: '$50M-$250M', label: '$50M - $250M' },
  { value: '$250M-$500M', label: '$250M - $500M' },
  { value: '>$500M', label: 'More than $500M' },
] as const;

export const supplierCountOptions = [
  { value: '<100', label: 'Less than 100' },
  { value: '100-300', label: '100 - 300' },
  { value: '300-500', label: '300 - 500' },
  { value: '>500', label: 'More than 500' },
] as const;
