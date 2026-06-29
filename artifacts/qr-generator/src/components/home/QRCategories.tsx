import { qrTypes } from '@/data/qr-types';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';

export function QRCategories() {
  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Create Any Type of Code</h2>
            <p className="text-lg text-muted-foreground">
              Our generator supports over 15 distinct data structures, formatted perfectly for native iOS and Android scanners.
            </p>
          </div>
          <Link href="/generator" className="text-primary hover:text-primary/80 font-medium whitespace-nowrap">
            Open Generator →
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {qrTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Link key={type.id} href="/generator">
                <Card className="p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform duration-300 hover:border-primary/50 cursor-pointer bg-background/50">
                  <Icon className="w-8 h-8 text-primary mb-2" />
                  <h3 className="font-medium text-sm text-foreground">{type.name}</h3>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
