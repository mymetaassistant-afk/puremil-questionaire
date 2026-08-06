export type BuyerType = 'Anak' | 'Diri sendiri' | '';

export interface QuestionnaireData {
  // Page 1
  BUYER_TYPE: BuyerType;
  
  // Page 2
  PRIMARY_GOAL: string;
  PRIMARY_GOAL_OTHER?: string;

  // Page 3 Branch
  CHILD_AGE: string;
  CHILD_AGE_MONTHS?: string;
  CHILD_AGE_OTHER?: string;
  EATING_GROWTH_ISSUES?: string[];
  MILK_TYPE: string | string[];
  MILK_TYPE_OTHER?: string;
  BRAND: string;
  PREFERENCE_NOTE: string;
  MILK_REJECT: string;
  PREVIOUS_TRY_NOTE: string;
  NIGHT_FEED: string;
  BOTTLES_PER_DAY: string;
  BOTTLES_PER_DAY_CUSTOM?: string;
  ADULT_STATUS: string;
  ADULT_STATUS_OTHER?: string;
  ADULT_ISSUE_DETAIL: string;

  // Page 4
  OTHER_SYMPTOMS: string[];
  OTHER_SYMPTOMS_CUSTOM?: string;

  // Page 5 - Contact
  CONTACT_NAME: string;
  CONTACT_PHONE: string;
  CHILD_NAME?: string;
  NOTES: string;
  CONSENT_CONTACT: boolean;

  // System & Metadata
  LEAD_ID?: string;
  TIMESTAMP?: string;
  REF_CODE?: string;
  ACTION_TYPE?: string;
  SOURCE?: string;
  STATUS?: 'Baharu' | 'Dihubungi' | 'Selesai';
  BOT_REPLY_SENT?: 'Ya' | 'Tidak';
}

export interface LeadRecord extends Omit<QuestionnaireData, 'OTHER_SYMPTOMS' | 'CONSENT_CONTACT' | 'STATUS' | 'BOT_REPLY_SENT' | 'MILK_TYPE' | 'EATING_GROWTH_ISSUES'> {
  LEAD_ID: string;
  TIMESTAMP: string;
  REF_CODE?: string;
  BUYER_TYPE: BuyerType;
  PRIMARY_GOAL: string;
  FLOW_ID?: string;
  CHILD_NAME?: string;
  CHILD_AGE: string;
  EATING_GROWTH_ISSUES?: string;
  ADULT_STATUS: string;
  MILK_TYPE: string;
  BRAND: string;
  PREFERENCE_NOTE: string;
  MILK_REJECT: string;
  PREVIOUS_TRY_NOTE: string;
  NIGHT_FEED: string;
  BOTTLES_PER_DAY: string;
  OTHER_SYMPTOMS: string;
  ADULT_ISSUE_DETAIL: string;
  CONTACT_NAME: string;
  CONTACT_PHONE: string;
  CONSENT_CONTACT: string;
  ACTION_TYPE: string;
  NOTES: string;
  SOURCE: string;
  STATUS: string;
  BOT_REPLY_SENT: string;
}
