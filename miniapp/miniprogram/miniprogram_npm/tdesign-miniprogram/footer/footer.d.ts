// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { SuperComponent } from '../common/src/index';
export default class Footer extends SuperComponent {
    externalClasses: string[];
    properties: import("./type").TdFooterProps;
    data: {
        prefix: string;
        classPrefix: string;
    };
}
