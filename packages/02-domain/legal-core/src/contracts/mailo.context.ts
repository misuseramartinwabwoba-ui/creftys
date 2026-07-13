export interface MailoValidationContext {
  tenureType?: string;
  status?: string;
  kibanjaDetails?: {
    landlordType?: string;
    endagaanoDocumentId?: string;
    landlordConsentDocumentId?: string;
  };
}
