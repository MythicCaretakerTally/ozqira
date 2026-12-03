// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ShapeEnum } from '../common/common';
export interface TdAvatarGroupProps {
    cascading?: {
        type: StringConstructor;
        value?: CascadingValue;
    };
    collapseAvatar?: {
        type: StringConstructor;
        value?: string;
    };
    max?: {
        type: NumberConstructor;
        value?: number;
    };
    shape?: {
        type: StringConstructor;
        value?: ShapeEnum;
    };
    size?: {
        type: StringConstructor;
        value?: string;
    };
}
export declare type CascadingValue = 'left-up' | 'right-up';
