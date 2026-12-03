// free signals: https://194-242-56-10.sslip.io/m/gh
import { SuperComponent } from '../common/src/index';
export default class Title extends SuperComponent {
    behaviors: string[];
    externalClasses: string[];
    options: {
        multipleSlots: boolean;
    };
    properties: import("./type").TdTitleProps;
    data: {
        prefix: string;
        classPrefix: string;
        isExpanded: boolean;
    };
    methods: {
        onExpand(): void;
        onCollapse(): void;
    };
}
