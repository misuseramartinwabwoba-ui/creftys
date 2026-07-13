import { PropertyFinanceCalculator } from '../../../components/property-detail/PropertyFinanceCalculator';

export const PropertyFinance = ({ price, tenureType }: any) => (
  <PropertyFinanceCalculator price={price} tenureType={tenureType} />
);
