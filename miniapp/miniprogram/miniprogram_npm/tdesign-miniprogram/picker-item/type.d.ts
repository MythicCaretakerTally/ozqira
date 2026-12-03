// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface TdPickerItemProps {
    format?: {
        type: undefined;
        value?: (option: PickerItemOption, columnIndex: number) => PickerItemOption;
    };
    options?: {
        type: ArrayConstructor;
        value?: PickerItemOption[];
    };
}
export interface PickerItemOption {
    label: string;
    value: string | number;
    icon?: string;
}
