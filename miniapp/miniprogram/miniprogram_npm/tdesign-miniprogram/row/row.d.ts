// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SuperComponent, RelationsOptions } from '../common/src/index';
export default class Row extends SuperComponent {
    externalClasses: any[];
    properties: import("./type").TdRowProps;
    data: {
        prefix: string;
    };
    relations: RelationsOptions;
    observers: {
        gutter(): void;
    };
    methods: {
        setGutter(): void;
    };
}
