export interface NavSection {
  header?: string;
  items: { label: string; to: string }[];
  isResource?: boolean;
}

export interface NavItem {
  label: string;
  sections: NavSection[];
}

export const navigationConfig: Record<string, NavItem> = {
  buy: {
    label: 'Buy',
    sections: [
      {
        header: 'Buy',
        items: [
          { label: 'Houses', to: '/buy/houses' },
          { label: 'Apartments', to: '/buy/apartments' },
          { label: 'Land', to: '/buy/land' },
          { label: 'Commercial', to: '/buy/commercial' },
          { label: 'New Developments', to: '/buy/new-developments' }
        ]
      }
    ]
  },
  rent: {
    label: 'Rent',
    sections: [
      {
        header: 'Rent',
        items: [
          { label: 'Residential', to: '/rent/residential' },
          { label: 'Commercial', to: '/rent/commercial' },
          { label: 'Short Stay', to: '/rent/short-stay' },
          { label: 'Student Housing', to: '/rent/student' }
        ]
      }
    ]
  },
  sell: {
    label: 'Sell',
    sections: [
      {
        header: 'Sell',
        items: [
          { label: 'List Property', to: '/create-listing' },
          { label: 'Seller Guide', to: '/sell/guide' },
          { label: 'Property Valuation', to: '/sell/valuation' },
          { label: 'Marketing Services', to: '/sell/marketing' }
        ]
      }
    ]
  },
  professionals: {
    label: 'Professionals',
    sections: [
      {
        header: 'Find Professionals',
        items: [
          { label: 'Find Agent', to: '/find-agent' },
          { label: 'Find Agency', to: '/agencies' }
        ]
      },
      {
        header: 'Join the Platform',
        items: [
          { label: 'Become an Agent', to: '/become-agent' },
          { label: 'Become an Agency', to: '/become-agency' }
        ],
        isResource: true
      }
    ]
  },
  insights: {
    label: 'Insights',
    sections: [
      {
        header: 'Market Intelligence',
        items: [
          { label: 'Market Reports', to: '/insights/reports' },
          { label: 'Price Trends', to: '/insights/trends' },
          { label: 'Neighbourhood Guides', to: '/insights/neighbourhoods' },
          { label: 'Investment Hotspots', to: '/insights/hotspots' }
        ]
      },
      {
        header: 'Research',
        items: [
          { label: 'Property Research', to: '/insights/research' }
        ]
      }
    ]
  }
};