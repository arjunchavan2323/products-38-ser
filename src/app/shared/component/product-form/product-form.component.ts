import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ienumpassenger, iproud } from '../../model/product';
import { ProductsService } from '../../services/products.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
@ViewChild('productfor') productfor!:NgForm
  constructor(private _productservice : ProductsService,
      private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }


  onsubmit(){
    if(this.productfor.valid){
      let new_product:iproud={
        ...this.productfor.value,
        Pid:Date.now().toString(),
        pStatus:ienumpassenger.Inprogress
      }
      this._productservice.createadd(new_product)
      .subscribe({
        next:data=> {
          this._snackbar.opensnackbar(data.msg)
          this.productfor.reset()
        }
      })
    }
  }

}
