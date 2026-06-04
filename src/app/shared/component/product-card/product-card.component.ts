import { Component, OnInit } from '@angular/core';
import { ienumpassenger, iproud } from '../../model/product';
import { ProductsService } from '../../services/products.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
productinfo:Array<iproud>=[]
all=ienumpassenger
  constructor(private _productservice : ProductsService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._productservice.fetchproduct()
    .subscribe({
      next:data=> {
        this.productinfo=data
      }
    })
  }


  trackbyfun(index :number, product:iproud){
    return product.Pid
  }

  onstatuschange(pid:string, pstatus:ienumpassenger){
    this._productservice.changestatus(pid, pstatus)
    .subscribe({
      next:data=> {
        this._snackbar.opensnackbar(data)
      }
    })
  }

}
