import { cn } from '@/lib/utils';
import { getPriorityColor, getStatusColor } from '@/lib/utils';

interface BadgeProps {
  label: string;
  type?: 'priority' | 'status' | 'custom';
  className?: string;
}

export default function Badge({ label, type = 'custom', className }: BadgeProps) {
  const colorClass = type === 'priority' ? getPriorityColor(label.toLowerCase()) :
    type === 'status' ? getStatusColor(label.toLowerCase().replace(' ', '_')) :
    'text-gray-600 bg-gray-50 border-gray-200';

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border capitalize',
      colorClass,
      className
    )}>
      {label.replace('_', ' ')}
    </span>
  );
}
