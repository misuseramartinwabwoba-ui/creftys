import React from 'react';
import {
  Home,
  Building2,
  Landmark,
  TrendingUp,
  Users,
  Phone,
  Mail,
  MapPin,
  Star,
  Heart,
  Share2,
  Bookmark,
  Calendar,
  Calculator,
  MessageCircle,
  Bell,
  Settings,
  User,
  LogOut,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Search,
  Filter,
  Menu,
  X,
  Plus,
  Minus,
  Check,
  AlertCircle,
  Info,
  Shield,
  Award,
  Clock,
  DollarSign,
  Percent,
  BarChart3,
  PieChart,
  CreditCard,
  Wallet,
  Zap,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Loader2,
} from 'lucide-react';

// Icon sizes
export const IconSize = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
} as const;

// Master Icon Component
interface MasterIconProps {
  name: keyof typeof iconMap;
  size?: keyof typeof IconSize;
  className?: string;
  color?: string;
}

const iconMap = {
  home: Home,
  building: Building2,
  landmark: Landmark,
  trending: TrendingUp,
  users: Users,
  phone: Phone,
  mail: Mail,
  pin: MapPin,
  star: Star,
  heart: Heart,
  share: Share2,
  bookmark: Bookmark,
  calendar: Calendar,
  calculator: Calculator,
  whatsapp: MessageCircle,
  bell: Bell,
  settings: Settings,
  user: User,
  logout: LogOut,
  chevronRight: ChevronRight,
  chevronLeft: ChevronLeft,
  chevronDown: ChevronDown,
  search: Search,
  filter: Filter,
  menu: Menu,
  close: X,
  plus: Plus,
  minus: Minus,
  check: Check,
  alert: AlertCircle,
  info: Info,
  shield: Shield,
  award: Award,
  clock: Clock,
  dollar: DollarSign,
  percent: Percent,
  chart: BarChart3,
  pie: PieChart,
  card: CreditCard,
  wallet: Wallet,
  zap: Zap,
  globe: Globe,
  lock: Lock,
  eye: Eye,
  eyeOff: EyeOff,
  loader: Loader2,
};

export const MasterIcon: React.FC<MasterIconProps> = ({
  name,
  size = 'md',
  className = '',
  color,
}) => {
  const IconComponent = iconMap[name];
  const iconSize = IconSize[size];
  
  if (!IconComponent) return null;
  
  return <IconComponent size={iconSize} className={className} color={color} />;
};

// Pre-configured icon components for common use cases
export const PropertyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <MasterIcon name="home" className={className} />
);

export const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <MasterIcon name="pin" className={className} />
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <MasterIcon name="whatsapp" className={className} />
);

export const SaveIcon: React.FC<{ className?: string }> = ({ className }) => (
  <MasterIcon name="bookmark" className={className} />
);

export const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
  <MasterIcon name="share" className={className} />
);
