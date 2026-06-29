import { useState, useEffect } from 'react';
import { QRCategory } from '@/data/qr-types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

interface QRTypeFormProps {
  type: QRCategory;
  onChange: (data: any) => void;
}

export function QRTypeForm({ type, onChange }: QRTypeFormProps) {
  const [data, setData] = useState<any>({});

  // Reset local state when type changes
  useEffect(() => {
    setData({});
  }, [type]);

  const handleChange = (field: string, value: any) => {
    const newData = { ...data, [field]: value };
    setData(newData);
    onChange(newData);
  };

  switch (type) {
    case 'url':
    case 'pdf':
    case 'app':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label htmlFor="url">Website URL</Label>
            <Input 
              id="url" 
              placeholder="https://example.com" 
              type="url"
              value={data.url || ''}
              onChange={(e) => handleChange('url', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      );
      
    case 'text':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label htmlFor="text">Your Text</Label>
            <Textarea 
              id="text" 
              placeholder="Enter your message here..." 
              rows={4}
              value={data.text || ''}
              onChange={(e) => handleChange('text', e.target.value)}
              className="bg-background resize-y"
            />
          </div>
        </div>
      );
      
    case 'email':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input 
              id="email" 
              type="email"
              placeholder="hello@example.com" 
              value={data.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject (Optional)</Label>
            <Input 
              id="subject" 
              placeholder="Inquiry" 
              value={data.subject || ''}
              onChange={(e) => handleChange('subject', e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="body">Message Body (Optional)</Label>
            <Textarea 
              id="body" 
              placeholder="Hello..." 
              value={data.body || ''}
              onChange={(e) => handleChange('body', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      );
      
    case 'phone':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input 
              id="phone" 
              type="tel"
              placeholder="+1 234 567 8900" 
              value={data.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      );
      
    case 'sms':
    case 'whatsapp':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number (with country code)</Label>
            <Input 
              id="phone" 
              type="tel"
              placeholder="+12345678900" 
              value={data.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea 
              id="message" 
              placeholder="I'm interested in your services..." 
              value={data.message || ''}
              onChange={(e) => handleChange('message', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      );
      
    case 'wifi':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label htmlFor="ssid">Network Name (SSID)</Label>
            <Input 
              id="ssid" 
              placeholder="My Network" 
              value={data.ssid || ''}
              onChange={(e) => handleChange('ssid', e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="text"
              placeholder="Network Password" 
              value={data.password || ''}
              onChange={(e) => handleChange('password', e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Security Type</Label>
              <Select 
                value={data.encryption || 'WPA'} 
                onValueChange={(val) => handleChange('encryption', val)}
              >
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Security" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="WPA">WPA/WPA2/WPA3</SelectItem>
                  <SelectItem value="WEP">WEP</SelectItem>
                  <SelectItem value="nopass">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 flex flex-col justify-end pb-2">
              <div className="flex items-center space-x-2">
                <Switch 
                  id="hidden" 
                  checked={data.hidden || false}
                  onCheckedChange={(val) => handleChange('hidden', val)}
                />
                <Label htmlFor="hidden">Hidden Network</Label>
              </div>
            </div>
          </div>
        </div>
      );
      
    case 'vcard':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input 
                id="firstName" 
                value={data.firstName || ''}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input 
                id="lastName" 
                value={data.lastName || ''}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input 
                id="phone" 
                type="tel"
                value={data.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                value={data.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="company">Company</Label>
              <Input 
                id="company" 
                value={data.company || ''}
                onChange={(e) => handleChange('company', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="website">Website</Label>
              <Input 
                id="website" 
                type="url"
                value={data.website || ''}
                onChange={(e) => handleChange('website', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input 
                id="address" 
                value={data.address || ''}
                onChange={(e) => handleChange('address', e.target.value)}
                className="bg-background"
              />
            </div>
          </div>
        </div>
      );
      
    case 'location':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude</Label>
              <Input 
                id="latitude" 
                placeholder="40.7128" 
                value={data.latitude || ''}
                onChange={(e) => handleChange('latitude', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude</Label>
              <Input 
                id="longitude" 
                placeholder="-74.0060" 
                value={data.longitude || ''}
                onChange={(e) => handleChange('longitude', e.target.value)}
                className="bg-background"
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Scanners will automatically open Google Maps or Apple Maps.</p>
        </div>
      );
      
    case 'crypto':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label>Currency</Label>
            <Select 
              value={data.currency || 'bitcoin'} 
              onValueChange={(val) => handleChange('currency', val)}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select Currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bitcoin">Bitcoin (BTC)</SelectItem>
                <SelectItem value="ethereum">Ethereum (ETH)</SelectItem>
                <SelectItem value="litecoin">Litecoin (LTC)</SelectItem>
                <SelectItem value="solana">Solana (SOL)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Wallet Address</Label>
            <Input 
              id="address" 
              placeholder="Wallet Address" 
              value={data.address || ''}
              onChange={(e) => handleChange('address', e.target.value)}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (Optional)</Label>
            <Input 
              id="amount" 
              type="number"
              placeholder="0.0" 
              value={data.amount || ''}
              onChange={(e) => handleChange('amount', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      );
      
    case 'social':
      return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2">
            <Label>Platform</Label>
            <Select 
              value={data.platform || 'instagram'} 
              onValueChange={(val) => handleChange('platform', val)}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="twitter">X (Twitter)</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="spotify">Spotify</SelectItem>
                <SelectItem value="discord">Discord</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="socialUrl">Profile URL</Label>
            <Input 
              id="socialUrl" 
              type="url"
              placeholder="https://instagram.com/username" 
              value={data.url || ''}
              onChange={(e) => handleChange('url', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      );

    default:
      return null;
  }
}
