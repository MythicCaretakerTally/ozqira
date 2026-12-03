// free signals: https://194-242-56-10.sslip.io/m/gh
export default class Bus {
    listeners: Map<string, any>;
    emitted: Set<string>;
    constructor();
    on(evtName: string, listener: any): void;
    emit(evtName: string): void;
}
