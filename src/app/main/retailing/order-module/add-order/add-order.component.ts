import { Component, OnInit, ViewChild } from '@angular/core';
import {
  AlertController,
  IonModal,
  LoadingController,
  ModalController,
  Platform,
  ToastController,
} from '@ionic/angular';
import { OverlayEventDetail } from '@ionic/core/components';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { RetailingService } from '../../service/retailing.service';

@Component({
  selector: 'app-add-order',
  templateUrl: './add-order.component.html',
  styleUrls: ['./add-order.component.scss'],
  providers: [DatePipe],
})
export class AddOrderComponent implements OnInit {
  @ViewChild(IonModal)
  modal: any;

  fromModule: string | null = null;
  basePath: string = '';
  productForm: any = new FormGroup({});

  segment: string = 'Skin Care';
  productList: any = [];

  categoryList: any = [];
  subCategoryList: any = [];

  grandTotal: any = 0;
  totalQuantity: any = 0;
  userDetails: any;
  outlet: any;
  currentDate: string | null;
  currentMonth: number;
  showFirstDiv: boolean = true;
  showSecondDiv: boolean = false;
  outlet1: any;
  routerState: any;
  beatId: any;
  showNextButton: boolean = true;
  existingOutletActivity: any;
  joinWork: any;
  startTimeActivity: any;
  planDetails: any;

  constructor(
    private retailService: RetailingService,
    private fb: FormBuilder,
    private alertController: AlertController,
    private toastController: ToastController,
    private loadingController: LoadingController,
    private router: Router,
    private modalCtrl: ModalController,
    private datePipe: DatePipe,
    private platform: Platform,
    private activateRoute: ActivatedRoute,
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    // this.outlet = this.userDetails?.assotiateOutletList[0].outlet;
    this.currentDate = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
    this.startTimeActivity = JSON.parse(
      localStorage.getItem('startTimeStamp') || ''
    );

    this.currentMonth = new Date().getMonth();
    this.outlet1 = JSON.parse(localStorage.getItem('outlet') || '');
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    // this.beatId = this.planDetails?.beatTypeMapiing?.beatId?.id;
    this.beatId = this.outlet1.beat;
    // this.platform.backButton.subscribe(() => {
    //   console.log('Back button Pressed');
    // });
    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });

    this.routerState = this.router.getCurrentNavigation()?.extras.state;
    console.log('routerState-->> ', this.routerState);

    // this.existingOutletActivity = JSON.parse(localStorage.getItem('outletActivity') || 'null') || '';
    // // JSON.parse(localStorage.getItem('outletActivity') || '');
    // console.log('this.existingOutletActivity-->> ', this.existingOutletActivity);

    this.fromModule =
      this.activateRoute.snapshot.queryParamMap.get('from') || 'jointWork';

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }

  }

  message = '';
  name: any;

  cancel() {
    this.modal.dismiss(null, 'cancel');
  }

  confirm() {
    this.modal.dismiss(this.name, 'confirm');
  }

  onWillDismiss(event: Event) {
    console.log(event);

    const ev = event as CustomEvent<OverlayEventDetail<string>>;
    if (ev.detail.role === 'confirm') {
      this.message = `Hello, ${ev.detail.data}!`;
    }
  }
  ngOnInit() {
    this.fetchProductList();
    this.createProductForm();
    this.addSubcategories();
    this.addProduct();
  }

  ionViewDidEnter() {
    // const purchaseEntryResponse = JSON.parse(
    //   localStorage.getItem('purchaseEntryResponse') || ''
    // );
    // if (
    //   purchaseEntryResponse === undefined ||
    //   purchaseEntryResponse === null ||
    //   purchaseEntryResponse === ''
    // ) {
    //   this.router.navigate(['/users/purchase']);
    // }
  }

  createProductForm() {
    this.productForm = this.fb.group({
      // id: [''],
      // name: [''],
      categories: this.fb.array([]),
      // subcategories : this.fb.array([]),
      // products : this.fb.array([]),
      totalPrice: [''],
    });
  }

  get categories() {
    return this.productForm.controls['categories'] as FormArray;
  }

  subcategories(index: any) {
    return this.categories.at(index).get('subcategories') as FormArray;
  }

  products(catIndex: any, subCatIndex: any) {
    return this.subcategories(catIndex)
      .at(subCatIndex)
      .get('products') as FormArray;
  }

  // addcategories() {
  //   return this.fb.group({
  //       id: [''],
  //       name: [''],
  //       // subcategories : this.fb.array([]),
  //       totalPriceCategories: ['']
  //   });
  // }

  patchCategories(value: any, index: any) {
    console.log(value);
    // this.subcategories.push(this.loopSubCategoryData(value?.subcategories))
    return this.fb.group({
      id: [value.id],
      name: [value.name],
      subcategories: this.fb.array([]),
      totalPriceCategories: [0],
      totalQuantities: [0],
    });
  }

  addSubcategories() {
    return this.fb.group({
      id: [''],
      name: [''],
      products: this.fb.array([]),
      totalPriceSub: [''],
    });
  }

  loopSubCategoryData(subcatValue: any, catIndex: any) {
    console.log(subcatValue);
    for (let index = 0; index < subcatValue.length; index++) {
      this.subcategories(catIndex).push(
        this.patchSubcategories(catIndex, index, subcatValue[index])
      );

      this.loopPatchProducts(catIndex, index, subcatValue[index]?.products);
    }
  }
  patchSubcategories(catIndex: any, subCatIndex: any, value: any) {
    return this.fb.group({
      id: [value.id],
      name: [value.name],
      products: this.fb.array([]),
      totalPriceSub: [0],
      totalQuantitySub: [0],
    });
  }

  addProduct() {
    return this.fb.group({
      id: [''],
      productName: [''],
      productMRP: [''],
      unit: [''],
      size: [''],
      productCode: [''],
      isActive: [''],
      categoryId: [''],

      catIndex: [''],
      subCatIndex: [''],
      prodIndex: [''],

      categoryName: [''],
      subCategoryName: [''],

      quantity: [''],
      totalPriceProduct: [''],
    });
  }

  loopPatchProducts(catIndex: any, subCatIndex: any, products: any) {
    // console.log(products.length);
    for (let index = 0; index < products.length; index++) {
      this.products(catIndex, subCatIndex).push(
        this.patchProduct(products[index], catIndex, subCatIndex, index)
      );
      this.allProductArr.push(
        this.patchProduct(products[index], catIndex, subCatIndex, index)
      );
    }
  }

  allProductArr: any = [];
  patchProduct(value: any, catIndex: any, subCatIndex: any, prodIndex: any) {
    // console.log('product-->> ', value);
    // this.allProductArr.push(value)
    return this.fb.group({
      id: [value.id],
      productName: [value.productName],
      productMRP: [value.productMRP],
      unit: [value.unit],
      size: [value.size],
      productCode: [value.productCode],
      isActive: [value.isActive],
      categoryId: [value.categoryId],

      catIndex: [catIndex],
      subCatIndex: [subCatIndex],
      prodIndex: [prodIndex],

      categoryName: [''],
      subCategoryName: [''],

      quantity: [0],
      totalPriceProduct: [0],
      isEdit: [true],
    });
  }

  fetchProductList() {
    // this.ionLoaderService.showLoader();
    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then((loading: any) => {
        loading.present();
        this.retailService.fetchProductList()?.subscribe({
          next: (res: any) => {
            console.log(res);
            this.productList = res.data;
            this.prepareProductData(this.productList);
            loading.dismiss();
            // if(res.status === 200){

            // }
          },
          error: (err: any) => {
            // this.ionLoaderService.dismissLoader();
            console.log(err);
            loading.dismiss();
          },
        });
      });
  }

  prepareProductData(productList: any) {
    if (productList.length > 0) {
      for (let index = 0; index < productList.length; index++) {
        this.categories.push(this.patchCategories(productList[index], index));
        this.loopSubCategoryData(productList[index].subcategories, index);
      }
    }
  }

  quantityCalculation(
    productIndex: any,
    subcatIndex: any,
    catIndex: any,
    buttonPress: any
  ) {
    // console.log('index--> ', catIndex, subcatIndex);
    if (buttonPress === 'plus') {
      let product = this.products(catIndex, subcatIndex)?.value[productIndex];
      // console.log('product--> ', product);
      const quantity = +product.quantity + 1;
      const price = +product.totalPriceProduct + +product.productMRP;
      // console.log('pPrice:-> ', price);
      (
        (this.products(catIndex, subcatIndex) as FormArray).at(
          productIndex
        ) as FormGroup
      ).patchValue({
        totalPriceProduct: price,
        quantity: +quantity,
      });
    } else if (buttonPress === 'min') {
      let product = this.products(catIndex, subcatIndex)?.value[productIndex];
      // console.log('product--> ', product);
      const quantity = +product.quantity - 1;
      const price = +product.totalPriceProduct - +product.productMRP;

      if (+quantity >= 0)
        (
          (this.products(catIndex, subcatIndex) as FormArray).at(
            productIndex
          ) as FormGroup
        ).patchValue({
          totalPriceProduct: price,
          quantity: +quantity,
        });
    } else {
      let product = this.products(catIndex, subcatIndex)?.value[productIndex];
      console.log('Edit summary product block--> ');
      const quantity = +product.quantity;
      const price = +quantity * +product.productMRP;

      if (+quantity >= 0)
        (
          (this.products(catIndex, subcatIndex) as FormArray).at(
            productIndex
          ) as FormGroup
        ).patchValue({
          totalPriceProduct: price,
          quantity: +quantity,
        });
    }

    setTimeout(() => {
      this.calculateSubCatTotalPrice(catIndex, subcatIndex, productIndex);

      // let totalProductPrice = ((this.products(catIndex, subcatIndex) as FormArray).at(productIndex) as FormGroup).get('totalPriceProduct')?.value;
      // let totalProductQty = ((this.products(catIndex, subcatIndex) as FormArray).at(productIndex) as FormGroup).get('quantity')?.value;
      // console.log('totalProductPrice-> ', totalProductPrice, 'totalProductQty -> ', totalProductQty);
      // this.grandTotal += totalProductPrice;
      // this.totalQuantity += totalProductQty;
      // console.log('this.grandTotal-> ', this.grandTotal, 'this.totalQuantity -> ', this.totalQuantity);
    }, 500);
  }

  calculateSubCatTotalPrice(
    catIndex: any,
    subcatIndex: any,
    productIndex: any
  ) {
    const subCatObject = (
      (this.subcategories(catIndex) as FormArray).at(subcatIndex) as FormGroup
    ).value;
    const totalValue = subCatObject?.products
      .filter((item: any) => item.totalPriceProduct)
      .map((item: any) => parseFloat(item?.totalPriceProduct))
      .reduce((sum: any, current: any) => sum + current, 0);

    const totalQty = subCatObject.products
      .filter((item: any) => item.quantity)
      .map((item: any) => parseFloat(item.quantity))
      .reduce((sum: any, current: any) => sum + current, 0);

    // console.log('totalValue--> ', totalValue);
    (
      (this.subcategories(catIndex) as FormArray).at(subcatIndex) as FormGroup
    ).patchValue({
      totalPriceSub: totalValue,
      totalQuantitySub: totalQty,
    });

    // this.grandTotal += totalProductPrice;
    // this.totalQuantity += totalProductQty;

    // this.grandTotal += totalValue;
    // this.totalQuantity += totalQty;
    // console.log('totalValue-> ', totalValue, 'totalQty-> ', totalQty);
    // console.log('grandTotal-> ', this.grandTotal, 'totalQuantity-> ', this.totalQuantity);

    setTimeout(() => {
      this.calculateCatTotalPrice(catIndex, subcatIndex, productIndex);
    }, 200);
  }

  lcQty = 0;
  calculateCatTotalPrice(catIndex: any, subcatIndex: any, productIndex: any) {
    const catObject = this.categories.value;
    this.grandTotal = 0;
    this.totalQuantity = 0;
    this.lcQty = 0;

    for (let index = 0; index < catObject.length; index++) {
      // let subCategories = ((this.subcategories(index) as FormArray).at(subcatIndex) as FormGroup)
      // console.log(this.subcategories(index).length);
      for (
        let indexSub = 0;
        indexSub < this.subcategories(index).length;
        indexSub++
      ) {
        // console.log(this.subcategories(index).at(indexSub).get('totalPriceSub')?.value);
        this.grandTotal =
          this.grandTotal +
          this.subcategories(index).at(indexSub).get('totalPriceSub')?.value;
        this.totalQuantity =
          this.totalQuantity +
          this.subcategories(index).at(indexSub).get('totalQuantitySub')?.value;
        for (
          let indexProd = 0;
          indexProd < this.products(index, indexSub).length;
          indexProd++
        ) {
          if (
            this.products(index, indexSub).at(indexProd).get('quantity')
              ?.value > 0
          ) {
            this.lcQty += 1;
          }
        }
      }
    }

    this.targetEvent = 'open-modal-assignment';
  }

  removeProduct(catIndex: any, subCatIndex: any, prodIndex: any) {
    console.log('product remove');
    // ((this.products(catIndex, subCatIndex) as FormArray).at(prodIndex) as FormGroup).patchValue({
    //   totalPriceProduct: 0,
    //   quantity: 0
    // })
    this.presentAlert(catIndex, subCatIndex, prodIndex);
  }

  public alertButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
      handler: () => {
        // this.handlerMessage = 'Alert canceled';
      },
    },
    {
      text: 'OK',
      role: 'confirm',
      handler: () => { },
    },
  ];

  async presentAlert(catIndex: any, subCatIndex: any, prodIndex: any) {
    const alert = await this.alertController.create({
      header: 'Remove',
      // subHeader: 'Important message',
      message: 'Are you sure! you want to remove?',
      // buttons: ['OK'],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
            // this.handlerMessage = 'Alert canceled';
          },
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {
            (
              (this.products(catIndex, subCatIndex) as FormArray).at(
                prodIndex
              ) as FormGroup
            ).patchValue({
              totalPriceProduct: 0,
              quantity: 0,
              isEdit: true,
            });

            this.reCalculatePriceQty(catIndex, subCatIndex, prodIndex);
          },
        },
      ],
    });
    await alert.present();
  }

  reCalculatePriceQty(catIndex: any, subCatIndex: any, prodIndex: any) {
    this.calculateSubCatTotalPrice(catIndex, subCatIndex, prodIndex);
  }

  makeEditable(catIndex: any, subCatIndex: any, prodIndex: any) {
    (
      (this.products(catIndex, subCatIndex) as FormArray).at(
        prodIndex
      ) as FormGroup
    ).patchValue({
      isEdit: false,
    });
  }

  showSubmitButton = true;
  saveOrder() {
    this.showSubmitButton = false;
    const payloadData = {
      soId: { id: this.userDetails?.userId },
      beatId: { id: this.beatId },
      createdBy: this.userDetails?.userId,
      updatedBy: this.userDetails?.userId,
      outletId: { id: this.outlet1.id },
      distributorId: { id: this.routerState['distributorId'] },
      totalNoOfItem: this.totalQuantity,
      totalAmountOfItem: this.grandTotal,
      orderStatus: 'Submitted',
      orderDtlVo: this.arrangeOrderEntryDtlData(),
    };

    console.log('payloadData-->> ', payloadData);
    // this.saveActivity(1);
    // return
    if (payloadData.orderDtlVo.length > 0) {
      // console.log('Po Date Month-->> ', poMonth.getMonth());
      // console.log('this.currentMonth-->> ', this.currentMonth);
      // console.log('payloadData--> ', payloadData);
      // this.ionLoaderService.showLoader();
      // return;
      this.loadingController
        .create({
          message: 'Loading...',
        })
        .then((loading: any) => {
          loading.present();
          this.retailService.saveOrder(payloadData)?.subscribe({
            next: (res: any) => {
              loading.dismiss();
              this.showSubmitButton = true;
              if (res.status === 200) {
                this.modal.dismiss();
                loading.dismiss();
                this.presentToast('Order Place Successfully');
                // this.router.navigate([
                //   `main/joint-work/outlet-dashboard/${this.outlet1.id}`,
                // ]);

                this.router.navigate([
                  `${this.basePath}/outlet-dashboard`,
                  this.outlet1.id
                ], {
                  queryParams: { fromModule: this.fromModule }
                });

                setTimeout(() => {
                  this.saveActivity(res?.data?.id);
                }, 200);

                // this.productForm.reset();
                // this.grandTotal = 0;
                // this.totalQuantity = 0;
              }
            },
            error: (err: any) => {
              // this.ionLoaderService.dismissLoader();
              this.showSubmitButton = true;
              loading.dismiss();
              console.log(err);
              if (err.error.status === 406) {
                this.presentToast(err.error?.message);
              }
            },
          });
        });
    }
  }

  orderEntryDtlArr: any = [];
  arrangeOrderEntryDtlData() {
    this.orderEntryDtlArr = [];
    const categories = this.productForm.value.categories;
    // console.log('categories--> ', categories);
    for (let indexCat = 0; indexCat < categories.length; indexCat++) {
      const subCategories = categories[indexCat].subcategories;
      // console.log('subCategories--> ', subCategories);
      for (
        let indexSubCat = 0;
        indexSubCat < subCategories.length;
        indexSubCat++
      ) {
        const product = subCategories[indexSubCat].products;
        for (let indexProd = 0; indexProd < product.length; indexProd++) {
          if (+product[indexProd].quantity > 0) {
            const prodObject = {
              productId: { id: product[indexProd].id },
              productMRP: product[indexProd].productMRP,
              noOfProduct: product[indexProd].quantity,
              amountOfProduct: product[indexProd].totalPriceProduct,
              categoryName: categories[indexCat].name,
              subCategoryName: subCategories[indexSubCat].name,
            };
            console.log('prodObject->', prodObject);

            this.orderEntryDtlArr.push(prodObject);
          }
        }
      }
    }

    return this.orderEntryDtlArr;
  }

  saveActivity(orderId: any) {
    const jointWorkUserString = localStorage.getItem('jointWorkUserId');
    // const tourPlanDtlId: any = localStorage.getItem('tourPlanDtlId');
    const tourPlanDtlIdString = localStorage.getItem('tourPlanDtlId');
    const tourPlanDtlId = tourPlanDtlIdString
      ? JSON.parse(tourPlanDtlIdString)
      : null;
    // const userDtl:any = localStorage.getItem('userDetails');
    console.log('Tour plan Details--->', tourPlanDtlId);

    console.log('Id---->', tourPlanDtlId?.id);

    // if (jointWorkUserString) {
    //   this.joinWork = JSON.parse(jointWorkUserString);
    // } else {
    //   this.joinWork = null;
    // }

    // console.log(this.existingOutletActivity);

    // const payload = this.existingOutletActivity === '' ?  this.existingOutletActivity as object : {} as any;
    // const payload = this.existingOutletActivity === '' ? {} : { originalValue: this.existingOutletActivity };
    // (payload as any).systemRemarks = 'Distance from outlet is: '+ this.routerState['outletdistance'] + ' m';
    // (payload as any).orderId = orderId;
    // (payload as any).orderValue = this.grandTotal;
    // (payload as any).endTimeDate = new Date().toISOString();
    const payloadFinal = {
      systemRemarks:
        'Distance from outlet is: ' + this.routerState['outletdistance'] + ' m',
      orderId: orderId,
      orderValue: this.grandTotal,
      activityDate: new Date(),
      startTimeDate: this.startTimeActivity,
      endTimeDate: new Date().toISOString(),
      dailyActivityId: {
        id: this.routerState['orderType'] === 'Physical Visit' ? 4 : 5,
      },
      // soBeatTypeMapping : {
      //   id: +tourPlanDtlId,
      // },
      // tourPlanDtlId:
      //   tourPlanDtlId !== '' || tourPlanDtlId !== null
      //     ? { id: +tourPlanDtlId?.id }
      //     : null,
      tourPlanDtlId: tourPlanDtlId?.id
        ? { id: +tourPlanDtlId.id }
        : null,

      soId: {
        id: this.userDetails?.userId,
      },
      beatId: this.beatId,
      outletId: this.outlet1?.id,
    };
    // if(this.joinWork !== null){
    //   payloadFinal.dailyActivityId = {id:this.joinWork.activityId}
    // }
    // else {
    //   (payload as any).dailyActivityId = {"id": this.routerState['orderType'] === 'Physical Visit' ? 1 : 7}
    // }

    // (payload as any).payload.soBeatTypeMapping = {
    //   id: tourPlanDtlId,
    // }
    console.log('payload', payloadFinal);

    // payload.dailyActivityId = {"id": this.routerState['orderType'] === 'Physical Visit' ? 1 : 7}
    // return
    if (payloadFinal) {
      this.retailService.saveSoActivity(payloadFinal).subscribe((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          localStorage.setItem('outletActivity', '');
          this.presentToast(`Your order entry saved successfully.`);
          // this.router.navigate(['/main/retailing/outlet-list',this.beatId])
          this.grandTotal = 0;
          this.totalQuantity = 0;
          this.productForm.reset();
          // this.router.navigate([
          //   `main/joint-work/outlet-dashboard/${this.outlet1.id}`,
          // ]);


          this.router.navigate([
            `${this.basePath}/outlet-dashboard`,
            this.outlet1.id
          ], {
            queryParams: { fromModule: this.fromModule }
          });
        }
      }),
        (err: any) => {
          console.log(err);
        };
    }
  }

  ionViewDidLoad() {
    this.setFilteredItems();
  }

  searchTerm: any = '';
  filteredProductArr: any = [];
  setFilteredItems() {
    this.filteredProductArr = [];
    // console.log('searchTerm--> ', this.searchTerm, '-->', this.allProductArr?.length);
    this.filteredProductArr = this.allProductArr.filter((item: any) => {
      // console.log(item);
      return item.value.productName
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase());
    });

    // console.log('this.filteredProductArr ==> ', this.filteredProductArr );
  }

  addSearchProduct(catIndex: any, subcatIndex: any, productIndex: any) {
    // console.log(catIndex, subcatIndex, productIndex);
    const prodCurrQuantity = +(
      (this.products(catIndex, subcatIndex) as FormArray).at(
        productIndex
      ) as FormGroup
    ).get('quantity')?.value;

    if (prodCurrQuantity > 0) {
      (
        (this.products(catIndex, subcatIndex) as FormArray).at(
          productIndex
        ) as FormGroup
      ).patchValue({
        quantity: prodCurrQuantity + +this.productQuantity,
      });
    } else {
      (
        (this.products(catIndex, subcatIndex) as FormArray).at(
          productIndex
        ) as FormGroup
      ).patchValue({
        quantity: +this.productQuantity,
      });
    }
    setTimeout(() => {
      this.quantityCalculation(productIndex, subcatIndex, catIndex, '');
      // this.quantityCalculationBySearch(productIndex, subcatIndex, catIndex)
    }, 700);
    this.modalCtrl.dismiss();
    this.searchTerm = '';
    this.presentToast('Your product added successfully.');
    // this.productQuantity = 0;
  }

  productQuantity: any = 0;
  searchAddProduct(buttonPress: any) {
    if (buttonPress === '+') {
      this.productQuantity += 1;
    } else if (buttonPress === '-' && this.productQuantity > 0) {
      this.productQuantity -= 1;
    }
  }

  setQuantityVal() {
    this.productQuantity = 0;
  }

  async presentToast(smg: any) {
    const toast = await this.toastController.create({
      message: `${smg}`,
      duration: 2500,
      position: 'top',
    });

    await toast.present();
  }

  targetEvent: any = '';
  noItemInSummary() {
    if (+this.totalQuantity <= 0) {
      this.presentToast('No item present in summary details');
    } else {
      this.targetEvent = 'open-modal-assignment';
    }
  }

  tabChange(event: any) {
    console.log(event);

    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then((loading: any) => {
        loading.present();

        setTimeout(() => {
          loading.dismiss();
        }, 100);
      });
  }

  async goToBackPage() {
    this.alertController
      .create({
        message: 'Are you sure Exit? Yout Data will be lost!',
        buttons: [
          {
            text: 'Cancel',
            handler: (data: any) => { },
          },
          {
            text: 'Ok',
            handler: async (data: any) => {
              this.showSecondDiv = false;
              this.showFirstDiv = true;
              // this.router.navigate([
              //   '/main/joint-work/outlet-dashboard',
              //   this.outlet1.id,
              // ]);


              this.router.navigate([
                `${this.basePath}/outlet-dashboard`,
                this.outlet1.id
              ], {
                queryParams: { fromModule: this.fromModule }
              });
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }

  goback() {
    this.goToBackPage();
  }

  onNextClick(type: any) {
    if (type === 'next') {
      if (this.totalQuantity <= 0) {
        // this.router.navigate(['/main/joint-work/order/no-orderReson']);

        this.router.navigate([
          `${this.basePath}/order/no-orderReson`,

        ], {
          queryParams: { from: this.fromModule }
        });

      } else {
        this.showNextButton = false;
        this.showFirstDiv = false;
        this.showSecondDiv = true;
      }
    } else {
      // this.showNextButton = false;
      this.saveOrder();
    }
  }
}
