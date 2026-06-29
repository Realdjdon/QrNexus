import { 
  Link, FileText, Mail, Phone, MessageSquare, 
  Wifi, Contact, MapPin, Bitcoin, File, 
  Smartphone, Instagram, Twitter, Facebook, Youtube, 
  Linkedin, Github
} from 'lucide-react';
import React from 'react';

export type QRCategory = 
  | 'url' | 'text' | 'email' | 'phone' | 'sms' | 'whatsapp'
  | 'wifi' | 'vcard' | 'location' | 'crypto' | 'pdf' | 'app' | 'social';

export interface QRTypeConfig {
  id: QRCategory;
  name: string;
  icon: React.ElementType;
  description: string;
}

export const qrTypes: QRTypeConfig[] = [
  { id: 'url', name: 'URL', icon: Link, description: 'Link to any website' },
  { id: 'text', name: 'Text', icon: FileText, description: 'Display plain text' },
  { id: 'email', name: 'Email', icon: Mail, description: 'Send an email' },
  { id: 'phone', name: 'Phone', icon: Phone, description: 'Call a number' },
  { id: 'sms', name: 'SMS', icon: MessageSquare, description: 'Send a text message' },
  { id: 'whatsapp', name: 'WhatsApp', icon: MessageSquare, description: 'WhatsApp chat' },
  { id: 'wifi', name: 'WiFi', icon: Wifi, description: 'Connect to network' },
  { id: 'vcard', name: 'vCard', icon: Contact, description: 'Save contact details' },
  { id: 'location', name: 'Location', icon: MapPin, description: 'Google Maps coords' },
  { id: 'crypto', name: 'Crypto', icon: Bitcoin, description: 'Receive crypto' },
  { id: 'pdf', name: 'PDF', icon: File, description: 'Link to a document' },
  { id: 'app', name: 'App Store', icon: Smartphone, description: 'Link to app stores' },
  { id: 'social', name: 'Social', icon: Instagram, description: 'Social media profile' },
];

export const formatQRData = (type: QRCategory, data: any): string => {
  switch (type) {
    case 'url':
      return data.url || 'https://';
    case 'text':
      return data.text || '';
    case 'email':
      const subject = data.subject ? `?subject=${encodeURIComponent(data.subject)}` : '';
      const body = data.body ? `${subject ? '&' : '?'}body=${encodeURIComponent(data.body)}` : '';
      return `mailto:${data.email || ''}${subject}${body}`;
    case 'phone':
      return `tel:${data.phone || ''}`;
    case 'sms':
      return `smsto:${data.phone || ''}:${data.message || ''}`;
    case 'whatsapp':
      return `https://wa.me/${data.phone || ''}?text=${encodeURIComponent(data.message || '')}`;
    case 'wifi':
      const encryption = data.encryption || 'WPA';
      const hidden = data.hidden ? 'true' : 'false';
      return `WIFI:T:${encryption};S:${data.ssid || ''};P:${data.password || ''};H:${hidden};;`;
    case 'vcard':
      return `BEGIN:VCARD
VERSION:3.0
N:${data.lastName || ''};${data.firstName || ''};;;
FN:${data.firstName || ''} ${data.lastName || ''}
ORG:${data.company || ''}
TEL;TYPE=WORK,VOICE:${data.phone || ''}
EMAIL;TYPE=PREF,INTERNET:${data.email || ''}
URL:${data.website || ''}
ADR;TYPE=WORK:;;${data.address || ''};;;;
END:VCARD`;
    case 'location':
      return `geo:${data.latitude || '0'},${data.longitude || '0'}`;
    case 'crypto':
      return `${data.currency || 'bitcoin'}:${data.address || ''}${data.amount ? '?amount=' + data.amount : ''}`;
    case 'pdf':
      return data.url || 'https://';
    case 'app':
      return data.url || 'https://';
    case 'social':
      return data.url || 'https://';
    default:
      return 'https://';
  }
};
