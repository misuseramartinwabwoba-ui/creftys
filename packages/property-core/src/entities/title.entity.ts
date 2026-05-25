import type { TitleType, EncumbranceType } from "@creftys/legal-core";

export interface Title {
  id: string;
  type: TitleType;                 // ← from legal-core
  parcelId: string;
  owner: string;
  encumbrances: Encumbrance[];
  expiryDate?: Date;
  autoRenewal?: boolean;
}

export interface Encumbrance {
  type: EncumbranceType;
  holder: string;
  registeredDate: Date;
  dischargeDocumentId?: string;
}
