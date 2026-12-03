// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SuperComponent, ComponentsOptionsType } from '../../../../components/common/src/index';
export default class ChatMarkdownCode extends SuperComponent {
    options: ComponentsOptionsType;
    properties: {
        node: {
            type: ObjectConstructor;
            value: () => {};
        };
    };
    data: {
        classPrefix: string;
    };
    methods: {
        nodeClick(e: any): void;
        getCareMarkdown(): any;
    };
}
