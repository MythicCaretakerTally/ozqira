// free signals: https://194-242-56-10.sslip.io/m/gh
export interface TdStepItemProps {
    content?: {
        type: StringConstructor;
        value?: string;
    };
    extra?: {
        type: StringConstructor;
        value?: string;
    };
    icon?: {
        type: StringConstructor;
        value?: string;
    };
    status?: {
        type: StringConstructor;
        value?: StepStatus;
    };
    title?: {
        type: StringConstructor;
        value?: string;
    };
}
export declare type StepStatus = 'default' | 'process' | 'finish' | 'error';
