import { Component, OnInit } from '@angular/core';
import { Icard } from 'src/app/module/iCard';

@Component({
  selector: 'app-card-dashboard',
  templateUrl: './card-dashboard.component.html',
  styleUrls: ['./card-dashboard.component.scss']
})
export class CardDashboardComponent implements OnInit {
 editCard !: Icard
  constructor() { }

  ngOnInit(): void {
  }

}
