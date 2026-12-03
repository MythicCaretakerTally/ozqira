// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface TdIndexesProps {
    current?: {
        type: null;
        value?: string | number;
    };
    defaultCurrent?: {
        type: null;
        value?: string | number;
    };
    indexList?: {
        type: ArrayConstructor;
        value?: Array<string | number>;
    };
    showFullIndex?: {
        type: BooleanConstructor;
        value?: Boolean;
    };
    sticky?: {
        type: BooleanConstructor;
        value?: Boolean;
    };
    stickyOffset?: {
        type: NumberConstructor;
        value?: number;
    };
}
