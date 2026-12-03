// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { SuperComponent } from '../common/src/index';
export default class Progress extends SuperComponent {
    externalClasses: string[];
    options: {
        multipleSlots: boolean;
    };
    properties: import("./type").TdProgressProps;
    data: {
        prefix: string;
        classPrefix: string;
        colorBar: string;
        heightBar: string;
        computedStatus: string;
        computedProgress: number;
        isIOS: boolean;
    };
    attached(): void;
    observers: {
        percentage(percentage: any): void;
        color(color: any): void;
        strokeWidth(strokeWidth: any): string;
        trackColor(trackColor: any): void;
    };
}
