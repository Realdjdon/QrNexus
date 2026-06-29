import { qrTypes, QRCategory } from '@/data/qr-types';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface QRTypeSelectorProps {
  activeType: QRCategory;
  onSelect: (type: QRCategory) => void;
}

export function QRTypeSelector({ activeType, onSelect }: QRTypeSelectorProps) {
  return (
    <ScrollArea className="w-full whitespace-nowrap pb-4">
      <div className="flex w-max space-x-2">
        {qrTypes.map((type) => {
          const Icon = type.icon;
          const isActive = activeType === type.id;
          
          return (
            <Button
              key={type.id}
              variant={isActive ? "default" : "outline"}
              className={`h-auto py-3 px-4 flex flex-col gap-2 rounded-xl border ${
                isActive 
                  ? 'border-primary glow-violet' 
                  : 'border-border bg-card/50 hover:bg-card hover:border-primary/50'
              } transition-all`}
              onClick={() => onSelect(type.id)}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
              <span className="text-xs font-medium">{type.name}</span>
            </Button>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
