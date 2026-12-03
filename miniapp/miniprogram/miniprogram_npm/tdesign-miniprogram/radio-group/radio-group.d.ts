// free signals: https://194-242-56-10.sslip.io/m/gh
import { SuperComponent, RelationsOptions } from '../common/src/index';
export default class RadioGroup extends SuperComponent {
    behaviors: string[];
    externalClasses: string[];
    data: {
        prefix: string;
        classPrefix: string;
        radioOptions: any[];
    };
    relations: RelationsOptions;
    properties: import("./type").TdRadioGroupProps<import("./type").RadioValue>;
    controlledProps: {
        key: string;
        event: string;
    }[];
    observers: {
        value(v: any): void;
        options(): void;
        disabled(v: any): void;
        direction(v: any): void;
    };
    methods: {
        getChildren(): any;
        updateValue(value: any): void;
        handleRadioChange(e: any): void;
        initWithOptions(): void;
    };
}
