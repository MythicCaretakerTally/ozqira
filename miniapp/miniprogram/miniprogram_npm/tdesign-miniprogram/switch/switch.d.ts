// free signals: https://194-242-56-10.sslip.io/m/gh
import { SuperComponent } from '../common/src/index';
export default class Switch extends SuperComponent {
    externalClasses: string[];
    behaviors: string[];
    properties: import("./type").TdSwitchProps;
    data: {
        prefix: string;
        classPrefix: string;
        checked: boolean;
    };
    controlledProps: {
        key: string;
        event: string;
    }[];
    observers: {
        value(val: any): void;
    };
    methods: {
        handleSwitch(): void;
    };
}
