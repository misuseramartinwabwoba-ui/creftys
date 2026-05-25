export interface CryptoPolicy {
  enabled: boolean;
  walletRequired: boolean;
  tokenizationAllowed: boolean;
  nftCertificatesAllowed: boolean;
  smartContractsAllowed: boolean;
  stablecoinPaymentsAllowed: boolean;
  onChainVerificationAllowed: boolean;
  blockchainNetworks: string[];
}
