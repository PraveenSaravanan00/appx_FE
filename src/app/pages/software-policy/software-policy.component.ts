import { Component } from '@angular/core';
import { GlobalServiceService } from 'src/services/global-service.service';
export interface PeriodicElement {
  id: number,
  software: string,
}
const ELEMENT_DATA: PeriodicElement[] = [
  { id: 1, software: 'Visual Studio Code', },
  { id: 2, software: 'xampp/apache' },
  { id: 3, software: 'MSSQL' },
  { id: 4, software: 'SSMS' },
  { id: 5, software: 'MySQL' },
  { id: 6, software: 'SQLyog' },
  { id: 7, software: 'MySQL Workbench' },
  { id: 8, software: 'Apache - xampp - lampp' },
  { id: 9, software: 'IIS' },
  { id: 10, software: 'Docker' },
  { id: 11, software: 'Virtualbox' },
  { id: 12, software: 'Google Chat' },

];

const ELEMENT_DATA_BLACK: PeriodicElement[] = [
  { id: 1, software: 'WhatsApp', },
  { id: 2, software: 'Spotify' },
  { id: 3, software: 'Youtube' },
  { id: 4, software: 'Social media' },
  { id: 5, software: 'MS Office' }

];
@Component({
  selector: 'app-software-policy',
  templateUrl: './software-policy.component.html',
  styleUrls: ['./software-policy.component.scss']
})
export class SoftwarePolicyComponent {
  constructor(private globalServiceRef: GlobalServiceService) {

  }

  ngOnInit() {
    this.fetchData()
  }


  fetchData() {
    this.globalServiceRef.getSoftware(true).subscribe((result) => {
      this.dataSource = result


    })

    this.globalServiceRef.getSoftware(false).subscribe((result) => {
      this.dataSourceBlack = result
    })
  }




  whiteStatus: boolean = true
  blackStatus: boolean = false

  displayedColumns: string[] = ['id', 'software'];
  dataSource: any 

  dataSourceBlack: any 


  whiteListCall() {
    this.blackStatus = false
    this.whiteStatus = true
    console.log('white');

  }
  blackListCall() {
    this.whiteStatus = false
    this.blackStatus = true
    console.log('black');

  }
}
