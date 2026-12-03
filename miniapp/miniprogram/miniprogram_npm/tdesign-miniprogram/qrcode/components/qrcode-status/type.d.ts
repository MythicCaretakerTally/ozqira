// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface QRCodeStatusProps {
    status?: 'active' | 'expired' | 'loading' | 'scanned';
    locale?: {
        expiredText?: string;
        refreshText?: string;
        scannedText?: string;
    };
    statusRender?: boolean;
}
