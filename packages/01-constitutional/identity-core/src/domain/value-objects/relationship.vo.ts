export type RelationType = "CHILD" | "SPOUSE" | "PARENT" | "SIBLING" | "NEXT_OF_KIN" | "DEPENDENT" | "EMPLOYER" | "LANDLORD" | "TENANT";

export interface Relationship {
  relatedPersonId: string;
  type: RelationType;
  isEmergencyContact: boolean;
  note?: string;
}
