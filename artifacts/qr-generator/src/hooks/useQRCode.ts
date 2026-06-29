import { useState, useEffect, useRef, useCallback } from 'react';
import QRCodeStyling, {
  Options,
  DrawType,
  TypeNumber,
  Mode,
  ErrorCorrectionLevel,
  DotType,
  CornerSquareType,
  CornerDotType,
} from 'qr-code-styling';

export interface QRSettings {
  width: number;
  height: number;
  margin: number;
  data: string;
  image?: string;
  dotsOptions: {
    color: string;
    type: DotType;
    gradient?: {
      type: 'linear' | 'radial';
      colorStops: { offset: number; color: string }[];
    };
  };
  backgroundOptions: {
    color: string;
  };
  cornersSquareOptions: {
    color?: string;
    type: CornerSquareType;
  };
  cornersDotOptions: {
    color?: string;
    type: CornerDotType;
  };
  imageOptions: {
    crossOrigin: string;
    margin: number;
    imageSize: number;
  };
  qrOptions: {
    errorCorrectionLevel: ErrorCorrectionLevel;
  };
}

export const defaultSettings: QRSettings = {
  width: 300,
  height: 300,
  margin: 10,
  data: 'https://nexusqr.com',
  dotsOptions: {
    color: '#6d28d9', // primary violet
    type: 'rounded',
  },
  backgroundOptions: {
    color: '#ffffff',
  },
  cornersSquareOptions: {
    type: 'extra-rounded',
  },
  cornersDotOptions: {
    type: 'dot',
  },
  imageOptions: {
    crossOrigin: 'anonymous',
    margin: 5,
    imageSize: 0.4,
  },
  qrOptions: {
    errorCorrectionLevel: 'Q',
  },
};

export function useQRCode(initialSettings: Partial<QRSettings> = {}) {
  const [settings, setSettings] = useState<QRSettings>({
    ...defaultSettings,
    ...initialSettings,
  });
  
  const qrCodeRef = useRef<QRCodeStyling | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize QR code instance
  useEffect(() => {
    if (!qrCodeRef.current) {
      qrCodeRef.current = new QRCodeStyling(settings as Options);
    }
    
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
      qrCodeRef.current.append(containerRef.current);
    }
  }, []); // Run once on mount

  // Update QR code when settings change
  useEffect(() => {
    if (qrCodeRef.current) {
      qrCodeRef.current.update(settings as Options);
    }
  }, [settings]);

  const updateSettings = useCallback((newSettings: Partial<QRSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const download = useCallback(async (extension: 'png' | 'jpeg' | 'webp' | 'svg', name = 'nexus-qr') => {
    if (qrCodeRef.current) {
      await qrCodeRef.current.download({ name, extension: extension as 'png' | 'jpeg' | 'webp' | 'svg' });
    }
  }, []);

  const getRawData = useCallback(async (extension: 'png' | 'jpeg' | 'webp' | 'svg') => {
    if (qrCodeRef.current) {
      return qrCodeRef.current.getRawData(extension);
    }
    return null;
  }, []);

  return {
    settings,
    updateSettings,
    containerRef,
    download,
    getRawData,
  };
}
