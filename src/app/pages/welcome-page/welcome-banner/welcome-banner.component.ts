import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { BannerConfig, BannerTypes, VideoInfo, WelcomePageService } from '../welcome-page.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { PitchCardType } from '../../../modules/shared/enums/pitch-card-type.enum';

@Component({
  selector: 'app-welcome-banner',
  templateUrl: './welcome-banner.component.html',
  styleUrls: ['./welcome-banner.component.scss', '../welcome-page.component.scss']
})

export class WelcomeBannerComponent implements OnInit {

  bannerConfig: BannerConfig;
  BannersTypesEnum = BannerTypes;
  partnersListUrls: any[];
  isDesktop: boolean = this.deviceService.isDesktop();
  isTablet: boolean = this.deviceService.isTablet();
  isMobile: boolean = this.deviceService.isMobile();
  isPortraitMode: boolean = window.innerHeight > window.innerWidth;

  @Input() bannerType: number;
  @Output() navigateTo: EventEmitter<any> = new EventEmitter();
  @Output() openModal: EventEmitter<boolean | VideoInfo> = new EventEmitter();

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.isPortraitMode = window.innerWidth < window.innerHeight;
  }

  constructor(
    private router: Router,
    private welcomeService: WelcomePageService,
    private deviceService: DeviceDetectorService
  ) {
  }

  ngOnInit(): void {
    this.setBannerConfig();
    this.partnersListUrls = this.welcomeService.getPartnersImageList(this.isMobile);
  }

  setBannerConfig() {
    this.bannerConfig = this.welcomeService.getBannerConfig(this.bannerType);
  }

  createBusiness(url, withAuth?: boolean) {
    if (this.bannerConfig.type === BannerTypes.ResumeBanner) {
      this.navigateTo.emit({url: url, withAuth: withAuth, type: PitchCardType.Resume});
    } else {
      this.navigateTo.emit({url: url, withAuth: withAuth});
    }
  }

  setOutputAction(data, withAuth?: boolean) {
    if (data?.url) {
      this.openModal.emit(data);
    } else if (typeof data === 'string') {
      this.navigateTo.emit({url: data, withAuth: withAuth});
    } else {
      this.openModal.emit();
    }
  }
}
