// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface TdChatListProps {
    animation?: {
        type: StringConstructor;
        value?: 'skeleton' | 'moving' | 'gradient' | 'dot';
    };
    data?: {
        type: ArrayConstructor;
        value?: Array<TdChatItemMeta>;
    };
    layout?: {
        type: StringConstructor;
        value?: 'both' | 'single';
    };
    reverse?: {
        type: BooleanConstructor;
        value?: boolean;
    };
}
export interface TdChatItemMeta {
    avatar?: string;
    name?: string;
    role?: string;
    datetime?: string;
    content?: string;
    status?: string;
}
