import { useState, useCallback } from 'react';
import { QRCategory, formatQRData } from '@/data/qr-types';
import { QRTypeSelector } from './QRTypeSelector';
import { QRTypeForm } from './QRTypeForm';
import { QRCustomizer } from './QRCustomizer';
import { QRPreview } from './QRPreview';
import { useQRCode, defaultSettings } from '@/hooks/useQRCode';
import { Card } from '@/components/ui/card';

export function QRGenerator() {
  const [activeType, setActiveType] = useState<QRCategory>('url');

  const { settings, updateSettings, containerRef, download, getRawData } = useQRCode({
    ...defaultSettings,
    width: 300,
    height: 300,
  });

  const handleDataChange = useCallback(
    (type: QRCategory, data: Record<string, string>) => {
      const formattedData = formatQRData(type, data);
      updateSettings({ data: formattedData });
    },
    [updateSettings]
  );

  const handleTypeChange = useCallback(
    (type: QRCategory) => {
      setActiveType(type);
      // Reset to empty data for the new type
      const formattedData = formatQRData(type, {});
      updateSettings({ data: formattedData });
    },
    [updateSettings]
  );

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative items-start">

        {/* Left Column: Editor */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          <Card className="p-4 md:p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-xs">
                1
              </span>
              Choose QR Type
            </h2>
            <QRTypeSelector activeType={activeType} onSelect={handleTypeChange} />
          </Card>

          <Card className="p-4 md:p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-xs">
                2
              </span>
              Enter Content
            </h2>
            <QRTypeForm
              type={activeType}
              onChange={(data) => handleDataChange(activeType, data)}
            />
          </Card>

          <Card className="p-4 md:p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-xs">
                3
              </span>
              Customize Design
            </h2>
            <QRCustomizer settings={settings} onChange={updateSettings} />
          </Card>
        </div>

        {/* Right Column: Preview (Sticky on Desktop) */}
        <div className="col-span-1 lg:col-span-4 lg:sticky lg:top-24">
          <QRPreview
            containerRef={containerRef}
            onDownload={download}
            getRawData={getRawData}
          />
        </div>
      </div>
    </div>
  );
}
