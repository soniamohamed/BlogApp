import { Component } from '@angular/core';
import { siteInfo } from '../../data/site-info-data';
@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  siteInfo = siteInfo;

  currentYear = new Date().getFullYear();
}
