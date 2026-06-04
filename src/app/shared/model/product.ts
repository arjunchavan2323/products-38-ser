



export interface iproud{
     pName: string;
    pDetail: string;
    pStatus: ienumpassenger;
    Pid: string;
}

export enum ienumpassenger{
    Inprogress='Inprogress',
    Dispatch='Dispatch',
    Deliverd='Deliverd'
}


export interface ires <T>{
    msg:string;
    data:   T
}