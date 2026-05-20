import { Component, OnInit } from '@angular/core';
import { DeviceDetectorService } from 'ngx-device-detector';

@Component({
  selector: 'app-lets-get-started',
  templateUrl: './lets-get-started.component.html',
  styleUrls: ['./lets-get-started.component.scss']
})
export class LetsGetStartedComponent implements OnInit {

  isMobile: boolean = this.deviceService.isMobile();

  constructor(
    private deviceService: DeviceDetectorService
  ) { }

  ngOnInit() {
  }

}
