import { Component, ElementRef, ViewChild } from '@angular/core';
import { GlobalServiceService } from 'src/services/global-service.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
export interface PeriodicElement {
  id: number,
  holiday: string,
  date: string
}

const ELEMENT_DATA: PeriodicElement[] = [
  { id: 1, holiday: 'New Year Day', date: '	01-01-2024 ( Mon )' },
  { id: 2, holiday: 'Pongal', date: '15-01-2024 ( Mon )' },
  { id: 3, holiday: 'Thiruvalluvar Day(Pongal)', date: '16-01-2024 ( Tue )  ' },
  { id: 4, holiday: 'Republic day	', date: '26-01-2024 ( Fri )' },
  { id: 5, holiday: 'Good Friday	', date: '	29-03-2024 ( Fri )' },
  { id: 6, holiday: 'May Day	', date: '	01-05-2024 ( Wed )' },
  { id: 7, holiday: 'Independence Day	', date: '15-08-2024 ( Thu )' },
  { id: 8, holiday: 'Gandhi Jayanti	', date: '02-10-2024 ( Wed )' },
  { id: 9, holiday: 'Ayudha Puja	', date: '	11-10-2024 ( Fri )' },
  { id: 10, holiday: 'Diwali', date: '	31-10-2024 ( Thu )' },
  { id: 11, holiday: 'Diwali', date: '01-11-2024 ( Fri )' },
  { id: 12, holiday: 'Christmas', date: '	25-12-2024 ( Wed )' },

];
@Component({
  selector: 'app-holidays-list',
  templateUrl: './holidays-list.component.html',
  styleUrls: ['./holidays-list.component.scss']
})
export class HolidaysListComponent {
  @ViewChild('content', { static: false }) content: ElementRef | undefined;
  displayedColumns: string[] = ['id', 'holiday', 'date'];
  dataSource: PeriodicElement[] | any;

  // @ViewChild('content') content:ElementRef | undefined;
  // @ViewChild('content') content:ElementRef | undefined;
  constructor(private globalRef: GlobalServiceService) { }
  ngOnInit() {
    this.globalRef.getHoliday().subscribe((result) => {
      if (result) {
        console.log('res', result);
        this.dataSource = result
      }
    })
  }

  SavePDF() {
    if (this.content != undefined) {
      const DATA = this.content.nativeElement;
      html2canvas(DATA).then(canvas => {
        const fileWidth = 208;
        const fileHeight = (canvas.height * fileWidth) / canvas.width;
        const FILEURI = canvas.toDataURL('image/png');
        let PDF = new jsPDF('p', 'mm', 'a4');
        let position = 0;
        PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
        PDF.save('Holiday_List_2024.pdf');
      });
    }
  }
}


