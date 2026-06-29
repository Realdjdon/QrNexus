import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, FileImage, FileCode, FileText } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useState } from 'react';

interface QRPreviewProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  onDownload: (extension: 'png' | 'jpeg' | 'webp' | 'svg', name?: string) => void;
  getRawData: (extension: 'png' | 'jpeg' | 'webp' | 'svg') => Promise<Blob | Buffer | null>;
}

export function QRPreview({ containerRef, onDownload, getRawData }: QRPreviewProps) {
  const [isPdfLoading, setIsPdfLoading] = useState(false);

  const handlePdfDownload = async () => {
    try {
      setIsPdfLoading(true);
      const rawData = await getRawData('png');
      if (!rawData) return;

      // getRawData returns either a Blob or a Buffer
      const blob = rawData instanceof Blob ? rawData : new Blob([rawData], { type: 'image/png' });
      const reader = new FileReader();

      reader.onloadend = () => {
        const base64data = reader.result as string;
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        // A4 = 210×297mm — center a 120×120mm QR
        const size = 120;
        const x = (210 - size) / 2;
        const y = (297 - size) / 2;

        pdf.addImage(base64data, 'PNG', x, y, size, size);
        pdf.save('nexus-qr.pdf');
        setIsPdfLoading(false);
      };

      reader.readAsDataURL(blob);
    } catch (e) {
      console.error('PDF Generation failed', e);
      setIsPdfLoading(false);
    }
  };

  return (
    <Card className="p-6 glass border-border/50 flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-6 w-full text-left text-foreground">Live Preview</h2>

      <div className="bg-white/5 dark:bg-black/20 p-8 rounded-3xl border border-border/50 mb-8 flex items-center justify-center min-h-[350px] w-full">
        {/* QR Code mounts here via containerRef */}
        <div
          ref={containerRef}
          className="qr-container bg-white p-2 rounded-xl shadow-lg transition-transform hover:scale-[1.02] duration-300"
        />
      </div>

      <div className="w-full space-y-4">
        <Button
          className="w-full h-12 text-md font-medium glow-violet"
          onClick={() => onDownload('png')}
        >
          <Download className="w-5 h-5 mr-2" /> Download PNG
        </Button>

        <div className="grid grid-cols-3 gap-3">
          <Button variant="outline" className="h-10" onClick={() => onDownload('svg')}>
            <FileCode className="w-4 h-4 mr-2" /> SVG
          </Button>
          <Button variant="outline" className="h-10" onClick={() => onDownload('jpeg')}>
            <FileImage className="w-4 h-4 mr-2" /> JPG
          </Button>
          <Button
            variant="outline"
            className="h-10"
            onClick={handlePdfDownload}
            disabled={isPdfLoading}
          >
            <FileText className="w-4 h-4 mr-2" /> PDF
          </Button>
        </div>
      </div>
    </Card>
  );
}
