import { Injectable } from '@angular/core';
import { ienumpassenger, iproud, ires } from '../model/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
 productArr:Array<iproud>=[
    {
      pName:'Samsung M31',
      pDetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, quis.' ,
      pStatus:ienumpassenger.Inprogress,
      Pid:'123'
    },

      {
      pName:'Iphone 16pro',
      pDetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, quis.' ,
      pStatus:ienumpassenger.Dispatch,
       Pid:'1234'
    },


      {
      pName:'Vivo ',
      pDetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, quis.' ,
      pStatus:ienumpassenger.Deliverd,
       Pid:'125663'
    }
  ]
  constructor() { }


  fetchproduct():Observable<Array<iproud>>{
    return of(this.productArr)

  }



  createadd(proud:iproud):Observable<ires<iproud>>{
    this.productArr.unshift(proud)

    return of({
      msg:`Products Added ${proud.pName} are succefully`,
      data:proud
    })
  }


  changestatus(proudid:string, status:ienumpassenger):Observable<string>{
    this.productArr.findIndex(p => {
      if(p.Pid===proudid){
        p.pStatus=status
      }
    })
    return of(`Products status ${status} are changed `)
  }
}
