import { Injectable } from '@angular/core';
import { PitchCardType } from '../../enums/pitch-card-type.enum';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { RestApiService } from '../../services/rest-api.service';

export interface PitchPackage {
  type: PitchCardType;
  title: string;
  shortDesc: string;
  longDesc: string[];
  img: string;
  comingSoon?: boolean;
}

export interface Counter {
  businessCount: number;
  businessType: PitchCardType;
}

export interface BillingMethodDto {
  id: number;
  type: number;
}

export interface RequestPaymentPlan {
  discountCode?: string;
  typeCounts: Counter[];
  billingMethodDto?: BillingMethodDto;
}

export interface ResponsePaymentPlan {
  amount: number;
  price: number;
  priceWoDiscount: number;
  discountId: null;
  discountCode: string;
  counters: Counter[];
  countBusiness: number;
  countBusinessDiscountTrue: number;
  countBusinessDiscountFalse: number;
  paymentFrequency: number;
  totalPriceBusinessDiscountTrue: number;
  totalPriceBusinessDiscountFalse: number;
  discountType?: null;
  isVolumeDiscountApplied?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SelectPitchCardsService {

  constructor(
    private restApiService: RestApiService,
    private fb: FormBuilder
  ) {
  }

  getPricingPackages(): PitchPackage[] {
    return [
      {
        type: PitchCardType.Basic,
        title: 'Company',
        shortDesc: 'Showcase your company and brand',
        longDesc: [
          'Represents the entire company',
          'Placed on Services search carousel',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from potential customers through FlipChat'
        ],
        img: './assets/images/welcome/intro-page/company.png'
      },
      {
        type: PitchCardType.Employee,
        title: 'Individual',
        shortDesc: 'Introduce yourself, stand out and be heard',
        longDesc: [
          'For sales, technicians, staff members, etc...',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from clients and potential customers through FlipChat',
        ],
        img: './assets/images/welcome/intro-page/individual.png'
      },
      {
        type: PitchCardType.Job,
        title: 'Job',
        shortDesc: 'Post your open job positions and recruit',
        longDesc: [
          'Pitch your available job position',
          'Searchable, shareable, networkable',
          'Includes employee video testimonials, website, social links, etc...',
          'Single tap application process',
          'Allows your applicants to apply with their Resume PitchCard'
        ],
        img: './assets/images/welcome/intro-page/job.png'
      },
      {
        type: PitchCardType.Service,
        title: 'Nonprofit',
        shortDesc: 'Spread your cause, share your mission',
        longDesc: [
          'Great for churches/charities and other nonprofits spreading their cause',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from people interested in your cause through FlipChat',
        ],
        img: './assets/images/welcome/intro-page/nonprofit.png'
      },
      {
        type: PitchCardType.Products,
        title: 'Product',
        shortDesc: 'Sell specific products or services',
        longDesc: [
          'Pitch and sell individual products',
          'Placed on Products search carousel',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from potential customers through FlipChat',
        ],
        img: './assets/images/welcome/intro-page/product.png',
        comingSoon: true
      },
    ];
  }

  getForm(): FormGroup {
    return this.fb.group({
      packages: this.fb.array(this.getTypeCounts()),
      discountCode: ''
    });
  }

  getTypeCounts(): any[] {
    const counters: any[] = [];
    this.getPricingPackages().map((pp) => {
      if (pp.type !== PitchCardType.Resume) {
        counters.push(this.fb.group({businessCount: 0, businessType: pp.type}));
      }
    });
    return counters;
  }

  calculateNewPaymentPlan(data: RequestPaymentPlan, isOrg?: boolean, orgId?: string): Observable<any> {
    const query = orgId ? `?createForOrgnization=${isOrg}&organizationId=${orgId}` : `?createForOrgnization=${isOrg}`;
    return this.restApiService.post(
      'get-new-plan',
      `business/calculate-business-plan-new${query}`,
      data,
      'page-center'
    );
  }

  addBusinesses(data: RequestPaymentPlan, createForOrg: boolean, orgId?: string): Observable<any> {
    const query = orgId ? `?createForOrgnization=${createForOrg}&organizationId=${orgId}` : `?createForOrgnization=${createForOrg}`;

    return this.restApiService.post(
      'add-new-business/s',
      `business/add-business${query}`,
      data,
      'page-center'
    );
  }
}
