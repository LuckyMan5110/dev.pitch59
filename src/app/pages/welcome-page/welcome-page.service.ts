import { Injectable } from '@angular/core';
import { PitchCardType } from '../../modules/shared/enums/pitch-card-type.enum';
import { CardPackageService } from '../../modules/cards-packages/services/card-package.service';
import { AppSettings } from '../../modules/shared/app.settings';
import { DeviceDetectorService } from 'ngx-device-detector';
import { StorageService } from '../../modules/shared/services/storage.service';

export enum WelcomeVideos {
  MainVideo = 0,
  DemoVideo = 1,
  HowItWorksJobs = 2,
  HowItWorksResume = 3,
  WatchOurPitch = 4,
  BusinessIntro = 5,
  ResumeIntro = 6
}

export enum BannerTypes {
  MainBanner = 1,
  ResumeBanner = 2,
  BusinessBanner = 3
}

export interface BannerConfig {
  type: number;
  whiteTitle: string;
  mobileWhiteTitle?: string;
  gradientTitle: string;
  mobileGradientTitle?: string;
  isGradientLast: boolean;
  isMobileGradientLast?: boolean;
  isSinglePCImage: boolean;
  subTitle: string;
  createBtnText: string;
  secondaryBtnText: string;
  imgBannerUrl: string;
  createBtnLink: string;
  secondaryLink: string | boolean | VideoInfo;
}

export interface IntroPageConfig {
  type: number;
  videoBlockTitle: string;
  mobileVideoBlockTitle: string;
  videoBlockSubTitle: string;
  videoBlockBtnLink: string;
  videoInfo: VideoInfo;
  tabsBlockTitle: string;
  mobileTabsBlockTitle: string;
  tabs: any[];
}

export interface VideoInfo {
  id: number;
  url: string;
  posterImgUrl: string;
}

@Injectable()

export class WelcomePageService {


  isTablet: boolean = this.dds.isTablet();
  isSmallTabletFlip =
    this.isTablet &&
    window.innerHeight < window.innerWidth &&
    window.innerWidth <= 1024 &&
    window.innerWidth >= 768;
  isBigTabletFlip =
    this.isTablet &&
    window.innerHeight < window.innerWidth &&
    window.innerWidth <= 1366 &&
    window.innerWidth >= 1024;

  constructor(
    private cardPackageService: CardPackageService,
    private dds: DeviceDetectorService,
    private storageService: StorageService
  ) {
  }

  static easeInOutCubic(currentTime: number, startValue: number, changeInValue: number, duration) {
    const time = (currentTime / duration) - 1;
    const timeCubic = time * time * time;
    return (changeInValue * (timeCubic + 1)) + startValue;
  }

  getBusinessTypeValue(type) {
    return type ? this.cardPackageService.getBusinessTypeValue(type) : '';
  }

  getVideoUrlsConfig(): VideoInfo[] {
    return [
      {id: WelcomeVideos.MainVideo, url: AppSettings.mainBannerVideoUrl, posterImgUrl: 'https://image.mux.com/rDjYLj003eQ8vXQnduCoKK36exNGeGKe7/thumbnail.png?time=55'},
      {id: WelcomeVideos.DemoVideo, url: AppSettings.ourStoryVideoUrl, posterImgUrl: 'https://image.mux.com/M3C00pyabzoEOMISZPlHc5RW2nDt3keit/thumbnail.png?time=120'},
      {
        id: WelcomeVideos.HowItWorksJobs,
        url: AppSettings.howItWorksJobsVideoUrl,
        posterImgUrl: 'https://image.mux.com/q5qO3j00WfYdBgIv9SW7Or4SYttcdq01h00/thumbnail.png?fit_mode=smartcrop&time=0'
      },
      {
        id: WelcomeVideos.HowItWorksResume,
        url: AppSettings.howItWorksResumeVideoUrl,
        posterImgUrl: 'https://image.mux.com/q5qO3j00WfYdBgIv9SW7Or4SYttcdq01h00/thumbnail.png?fit_mode=smartcrop&time=21'
      }
    ];
  }

  smoothVerticalScrolling(scrollTo, duration, x?) {
    const scrollFrom = window.scrollY || window.pageYOffset || 0;

    const scrollDiff = scrollTo - scrollFrom;

    let currentTime = 0;
    const increment = 20;
    const url = document.location.pathname;

    (function animateScroll() {
      currentTime += increment;
      const newScrollPos = WelcomePageService.easeInOutCubic(
          currentTime,
          scrollFrom,
          scrollDiff,
          duration
      );
      if (currentTime > duration || url !== document.location.pathname) {
        return;
      }
      window.scrollTo(x !== null ? x : 0, newScrollPos);

      setTimeout(animateScroll, increment);
    })();
  }

  smoothHorizontalScrolling(positionX, positionY, duration) {
    const scrollFrom = window.scrollX || window.pageXOffset || 0;

    const scrollDiff = positionX - scrollFrom;

    let currentTime = 0;
    const increment = 20;
    const url = document.location.pathname;

    (function animateScroll() {
      currentTime += increment;
      const newScrollPos = WelcomePageService.easeInOutCubic(
          currentTime,
          scrollFrom,
          scrollDiff,
        duration
      );
      if (currentTime > duration || url !== document.location.pathname) {
        return;
      }
      window.scrollTo(newScrollPos, positionY);

      setTimeout(animateScroll, increment);
    })();
  }

  getBannerConfig(landing): BannerConfig {
    switch (landing) {
      case BannerTypes.MainBanner:
        return {
          type: BannerTypes.MainBanner,
          whiteTitle: 'Your most powerful asset is ',
          gradientTitle: 'you',
          isGradientLast: true,
          isMobileGradientLast: true,
          isSinglePCImage: false,
          subTitle: 'People hire people they know, like and trust. PitchCards deliver your perfect 59-second pitch to land your next job, customer, employee, and more...',
          createBtnText: 'CREATE PITCHCARDS',
          secondaryBtnText: 'WATCH OUR PITCH',
          imgBannerUrl: './assets/images/welcome/banners-imgs/carousel-5.png',
          createBtnLink: '/select-pitchcards',
          secondaryLink: {
            id: WelcomeVideos.WatchOurPitch,
            url: AppSettings.watchOurPitchVideoUrl,
            posterImgUrl: 'https://image.mux.com/vgkiy9qhM81l9s8LnrgFFgprd11NjFw5/thumbnail.jpg?time=59'
          }
        };
      case BannerTypes.ResumeBanner:
        return {
          type: BannerTypes.ResumeBanner,
          whiteTitle: 'Those that stand out get the ',
          mobileWhiteTitle: 'Get the right ',
          gradientTitle: 'job',
          isGradientLast: true,
          isMobileGradientLast: true,
          isSinglePCImage: true,
          subTitle: 'Resume PitchCards help you stand out from other applicants and allow employers to get to know the real you in 59 seconds. Landing the perfect job starts with creating your FREE Resume PitchCard.',
          createBtnText: 'CREATE PITCHCARD',
          secondaryBtnText: 'SEARCH JOBS',
          imgBannerUrl: './assets/images/welcome/banners-imgs/carousel-1.png',
          createBtnLink: '/select-pitchcards',
          secondaryLink: '/search?types=job'
        };
      case BannerTypes.BusinessBanner:
        return {
          type: BannerTypes.BusinessBanner,
          whiteTitle: ' your business and your team',
          mobileWhiteTitle: 'Grow your ',
          gradientTitle: 'Grow',
          mobileGradientTitle: 'business',
          isGradientLast: false,
          isMobileGradientLast: true,
          isSinglePCImage: false,
          subTitle: 'Grow your revenue, introduce your team, spread your cause, and hire better employees by using the world’s most persuasive tool. The PitchCard.',
          createBtnText: 'CREATE PITCHCARDS',
          secondaryBtnText: 'REQUEST A DEMO',
          imgBannerUrl: './assets/images/welcome/banners-imgs/carousel-3.png',
          createBtnLink: '/select-pitchcards',
          secondaryLink: true
        };
      default:
        break;
    }
  }

  getPartnersImageList(isMobile) {
    switch (isMobile) {
      case true:
        return [
          {url: './assets/images/partners/pattern.svg', title: 'pattern'},
          {url: './assets/images/partners/UVU.png', title: 'UVU'},
          {url: './assets/images/partners/revetize.svg', title: 'revetize'},
        ];
      case false:
        return [
          {url: './assets/images/partners/lucid.png', title: 'lucid'},
          {url: './assets/images/partners/ivory-homes.png', title: 'ivory-homes'},
          {url: './assets/images/partners/USC.png', title: 'usc'},
          {url: './assets/images/partners/pattern.svg', title: 'pattern'},
          {url: './assets/images/partners/UVU.png', title: 'UVU'},
          {url: './assets/images/partners/tanner.png', title: 'tanner'},
        ];
    }
  }

  getIntroPageConfig(type): IntroPageConfig {
    if (type) {
      switch (type) {
        case BannerTypes.ResumeBanner:
          return {
            type: type,
            videoBlockTitle: 'Network. Get recruited. ',
            mobileVideoBlockTitle: 'Network, get recruited and apply to jobs.',
            videoBlockSubTitle: '“It’s almost like a personal, resume business card that’s always with you and lets you pitch employers! I love it!”  Grace B.',
            videoBlockBtnLink: '/create',
            videoInfo: {
              id: WelcomeVideos.ResumeIntro,
              url: AppSettings.resumeIntroVideoUrl,
              posterImgUrl: 'https://image.mux.com/s3xvo2Zc02Bmv02S4t01slLBnm2jHxilFzU/thumbnail.png?fit_mode=smartcrop&time=0'
            },
            tabsBlockTitle: 'Instantly share your PitchCard anywhere and apply for jobs with a single tap.',
            mobileTabsBlockTitle: 'Share your PitchCard everywhere and apply for jobs with a single tap.',
            tabs: this.getResumeTabs()
          };
        case BannerTypes.BusinessBanner:
          return {
            type: type,
            videoBlockTitle: 'Nail your perfect elevator pitch, then network it everywhere.',
            mobileVideoBlockTitle: 'Nail your perfect elevator pitch, then network it everywhere.',
            videoBlockSubTitle: 'With business PitchCards, sharing your PitchCard is as easy as swiping up.',
            videoBlockBtnLink: '/select-pitchcards',
            videoInfo: {
              id: WelcomeVideos.BusinessIntro,
              url: AppSettings.businessIntroVideoUrl,
              posterImgUrl: 'https://image.mux.com/dk5Xir9zbjDpdOBceksHVdGZNFjjSemK/thumbnail.png?fit_mode=smartcrop&time=315'
            },
            tabsBlockTitle: 'Introduce your employees, services, products and job positions to the world with a variety of PitchCards.',
            mobileTabsBlockTitle: 'Introduce your employees, services, products and job positions to the world with a variety of PitchCards.',
            tabs: this.getBusinessTabs()
          };
        default:
          break;
      }
    }
  }

  getResumeTabs() {
    return [
      {
        title: 'Resume',
        subTitle: 'PitchCard',
        description: 'Don’t stress, you can redo your video at any time. With pitch tips, topics, and even a built in teleprompter, you can do this.',
        btnText: 'CREATE PITCHCARD',
        btnUrl: '/create',
        cardImg: './assets/images/welcome/intro-page/resumes.png',
        type: PitchCardType.Resume
      },
      {
        title: 'Jobs',
        subTitle: 'Search and apply',
        description: 'After you’ve created a Resume PitchCard, you can be recruited and apply to jobs with a single tap.',
        btnText: 'SEARCH JOBS',
        btnUrl: '/search?types=job',
        cardImg: './assets/images/welcome/intro-page/job.png',
        type: PitchCardType.Job
      }
    ];
  }

  getBusinessTabs() {
    return [
      {
        title: 'Company',
        subTitle: 'Showcase your company and brand',
        descList: [
          'Represents the entire company',
          'Placed on Services search carousel',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from potential customers through FlipChat',
        ],
        cardImg: './assets/images/welcome/intro-page/company.png',
        type: PitchCardType.Basic,
        comingSoon: false
      },
      {
        title: 'Individual',
        subTitle: 'Introduce yourself, stand out and be heard',
        descList: [
          'For sales, technicians, staff members, etc...',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from clients and potential customers through FlipChat'
        ],
        cardImg: './assets/images/welcome/intro-page/individual.png',
        type: PitchCardType.Employee,
        comingSoon: false
      },
      {
        title: 'Job',
        subTitle: 'Post your open job positions and recruit',
        descList: [
          'Pitch your available job position',
          'Searchable, shareable, networkable',
          'Includes employee video testimonials, website, social links, etc...',
          'Single tap application process',
          'Allows your applicants to apply with their Resume PitchCard'
        ],
        cardImg: './assets/images/welcome/intro-page/job.png',
        type: PitchCardType.Job,
        comingSoon: false,
      },
      {
        title: 'Nonprofit',
        subTitle: 'Spread your cause, share your mission',
        descList: [
          'Great for churches/charities and other nonprofits spreading their cause',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from people interested in your cause through FlipChat'
        ],
        cardImg: './assets/images/welcome/intro-page/nonprofit.png',
        type: PitchCardType.Service,
        comingSoon: false
      },
      {
        title: 'Product',
        subTitle: 'Sell specific products and services',
        descList: [
          'Pitch and sell individual products',
          'Placed on Products search carousel',
          'Searchable, shareable, networkable',
          'Includes video testimonials, website, social links, etc...',
          'Receive messages and notifications from potential customers through FlipChat'
        ],
        cardImg: './assets/images/welcome/intro-page/product.png',
        type: PitchCardType.Products,
        comingSoon: true
      },
      {
        comingSoon: true
      }
    ];
  }

  setLastPageUrl() {
    this.storageService.setSession(AppSettings.LAST_PAGE_URL, window.location.pathname);
  }
}
