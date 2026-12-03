// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface TdChatLoadingProps {
    animation?: {
        type: StringConstructor;
        value?: 'skeleton' | 'moving' | 'gradient' | 'dots';
    };
    text?: {
        type: StringConstructor;
        value?: string;
    };
}
