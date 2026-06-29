import { useState } from 'react';
import { QRSettings } from '@/hooks/useQRCode';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DotType, CornerSquareType, CornerDotType } from 'qr-code-styling';
import { Palette, Box, Image as ImageIcon, Settings2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QRCustomizerProps {
  settings: QRSettings;
  onChange: (settings: Partial<QRSettings>) => void;
}

export function QRCustomizer({ settings, onChange }: QRCustomizerProps) {
  const [logoPreview, setLogoPreview] = useState<string | null>(settings.image || null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setLogoPreview(result);
        onChange({ image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoPreview(null);
    onChange({ image: undefined });
  };

  return (
    <Tabs defaultValue="colors" className="w-full">
      <TabsList className="w-full grid grid-cols-4 bg-muted/50 p-1 rounded-xl mb-4">
        <TabsTrigger value="colors" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><Palette className="w-4 h-4 mr-2 hidden sm:inline-block" /> Colors</TabsTrigger>
        <TabsTrigger value="shapes" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><Box className="w-4 h-4 mr-2 hidden sm:inline-block" /> Shapes</TabsTrigger>
        <TabsTrigger value="logo" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><ImageIcon className="w-4 h-4 mr-2 hidden sm:inline-block" /> Logo</TabsTrigger>
        <TabsTrigger value="advanced" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><Settings2 className="w-4 h-4 mr-2 hidden sm:inline-block" /> Opts</TabsTrigger>
      </TabsList>

      {/* COLORS */}
      <TabsContent value="colors" className="space-y-6 animate-in fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label>Foreground Color</Label>
            <div className="flex gap-2 items-center">
              <Input 
                type="color" 
                value={settings.dotsOptions.color}
                onChange={(e) => onChange({ dotsOptions: { ...settings.dotsOptions, color: e.target.value } })}
                className="w-12 h-12 p-1 cursor-pointer bg-background"
              />
              <Input 
                type="text" 
                value={settings.dotsOptions.color}
                onChange={(e) => onChange({ dotsOptions: { ...settings.dotsOptions, color: e.target.value } })}
                className="font-mono bg-background"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <Label>Background Color</Label>
            <div className="flex gap-2 items-center">
              <Input 
                type="color" 
                value={settings.backgroundOptions.color === 'transparent' ? '#ffffff' : settings.backgroundOptions.color}
                disabled={settings.backgroundOptions.color === 'transparent'}
                onChange={(e) => onChange({ backgroundOptions: { ...settings.backgroundOptions, color: e.target.value } })}
                className="w-12 h-12 p-1 cursor-pointer bg-background disabled:opacity-50"
              />
              <Input 
                type="text" 
                value={settings.backgroundOptions.color}
                disabled={settings.backgroundOptions.color === 'transparent'}
                onChange={(e) => onChange({ backgroundOptions: { ...settings.backgroundOptions, color: e.target.value } })}
                className="font-mono bg-background disabled:opacity-50"
              />
            </div>
            <div className="flex items-center space-x-2 pt-1">
              <Switch 
                id="transparent-bg" 
                checked={settings.backgroundOptions.color === 'transparent'}
                onCheckedChange={(checked) => onChange({ 
                  backgroundOptions: { color: checked ? 'transparent' : '#ffffff' } 
                })}
              />
              <Label htmlFor="transparent-bg" className="text-sm font-normal text-muted-foreground">Transparent Background</Label>
            </div>
          </div>
        </div>
      </TabsContent>

      {/* SHAPES */}
      <TabsContent value="shapes" className="space-y-6 animate-in fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label>Pattern Style</Label>
            <Select 
              value={settings.dotsOptions.type} 
              onValueChange={(val: DotType) => onChange({ dotsOptions: { ...settings.dotsOptions, type: val } })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select Style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square</SelectItem>
                <SelectItem value="dots">Dots</SelectItem>
                <SelectItem value="rounded">Rounded</SelectItem>
                <SelectItem value="classy">Classy</SelectItem>
                <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
                <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-3">
            <Label>Corner Square Style</Label>
            <Select 
              value={settings.cornersSquareOptions.type} 
              onValueChange={(val: CornerSquareType) => onChange({ cornersSquareOptions: { ...settings.cornersSquareOptions, type: val } })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select Style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square</SelectItem>
                <SelectItem value="dot">Dot</SelectItem>
                <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-3">
            <Label>Corner Dot Style</Label>
            <Select 
              value={settings.cornersDotOptions.type} 
              onValueChange={(val: CornerDotType) => onChange({ cornersDotOptions: { ...settings.cornersDotOptions, type: val } })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select Style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square</SelectItem>
                <SelectItem value="dot">Dot</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </TabsContent>

      {/* LOGO */}
      <TabsContent value="logo" className="space-y-6 animate-in fade-in">
        <div className="space-y-4">
          <Label>Upload Logo</Label>
          <div className="flex items-center gap-4">
            {logoPreview ? (
              <div className="relative w-20 h-20 rounded-xl border border-border bg-background flex items-center justify-center overflow-hidden">
                <img src={logoPreview} alt="Logo preview" className="max-w-full max-h-full object-contain" />
                <button 
                  onClick={removeLogo}
                  className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full sm:w-auto px-8 h-20 border-2 border-dashed border-border rounded-xl cursor-pointer hover:bg-muted/50 hover:border-primary/50 transition-colors">
                <div className="flex flex-col items-center justify-center pt-2 pb-2">
                  <ImageIcon className="w-6 h-6 text-muted-foreground mb-1" />
                  <p className="text-xs text-muted-foreground">Click to upload</p>
                </div>
                <input type="file" className="hidden" accept="image/png, image/jpeg, image/svg+xml" onChange={handleLogoUpload} />
              </label>
            )}
          </div>
          
          {logoPreview && (
            <div className="space-y-3 pt-4">
              <div className="flex justify-between items-center">
                <Label>Logo Size</Label>
                <span className="text-xs text-muted-foreground">{Math.round(settings.imageOptions.imageSize * 100)}%</span>
              </div>
              <Slider 
                value={[settings.imageOptions.imageSize]} 
                min={0.1} 
                max={0.5} 
                step={0.05}
                onValueChange={([val]) => onChange({ imageOptions: { ...settings.imageOptions, imageSize: val } })}
              />
            </div>
          )}
        </div>
      </TabsContent>

      {/* ADVANCED */}
      <TabsContent value="advanced" className="space-y-6 animate-in fade-in">
        <div className="space-y-6">
          <div className="space-y-3">
            <Label>Error Correction Level</Label>
            <Select 
              value={settings.qrOptions.errorCorrectionLevel} 
              onValueChange={(val: any) => onChange({ qrOptions: { ...settings.qrOptions, errorCorrectionLevel: val } })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="L">Low (7%) - Best for dense data</SelectItem>
                <SelectItem value="M">Medium (15%)</SelectItem>
                <SelectItem value="Q">Quartile (25%) - Good for logos</SelectItem>
                <SelectItem value="H">High (30%) - Best for logos</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">Higher levels allow the QR code to be scanned even if part of it is obscured (like by a logo), but makes the code denser.</p>
          </div>
          
          <div className="space-y-3 pt-2 border-t border-border">
            <div className="flex justify-between items-center">
              <Label>Margin (Quiet Zone)</Label>
              <span className="text-xs text-muted-foreground">{settings.margin}px</span>
            </div>
            <Slider 
              value={[settings.margin]} 
              min={0} 
              max={50} 
              step={1}
              onValueChange={([val]) => onChange({ margin: val })}
            />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
