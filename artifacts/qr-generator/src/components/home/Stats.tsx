export function Stats() {
  return (
    <section className="py-12 border-y border-border bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          <div className="space-y-2">
            <h4 className="text-4xl md:text-5xl font-bold text-foreground">10M+</h4>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Codes Generated</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-4xl md:text-5xl font-bold text-foreground">25+</h4>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">QR Types</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-4xl md:text-5xl font-bold text-foreground">4</h4>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Export Formats</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">100%</h4>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Free Forever</p>
          </div>
          
        </div>
      </div>
    </section>
  );
}
