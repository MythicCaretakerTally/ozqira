// free signals: https://194-242-56-10.sslip.io/m/gh
export interface TdDividerProps {
    align?: {
        type: StringConstructor;
        value?: 'left' | 'right' | 'center';
    };
    content?: {
        type: StringConstructor;
        value?: string;
    };
    dashed?: {
        type: BooleanConstructor;
        value?: boolean;
    };
    layout?: {
        type: StringConstructor;
        value?: 'horizontal' | 'vertical';
    };
}
