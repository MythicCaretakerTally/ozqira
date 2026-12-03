// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { SuperComponent } from '../common/src/index';
export default class extends SuperComponent {
    options: {
        multipleSlots: boolean;
    };
    externalClasses: string[];
    properties: import("./type").TdEmptyProps;
    data: {
        prefix: string;
        classPrefix: string;
    };
    observers: {
        icon(icon: any): void;
    };
}
