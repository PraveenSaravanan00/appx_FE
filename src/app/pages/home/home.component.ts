import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { InterviewDetailsService } from 'src/services/interview-details.service';
import { InfoDetailsComponent } from 'src/app/@core/dialog/info-details/info-details.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { AddInterviewFormComponent } from 'src/app/@core/dialog/add-interview-form/add-interview-form.component';
import { MatSort } from '@angular/material/sort';
import { ItableData } from './home.model';
import { Ibdes } from './home.model';
import { IinterviewDetails } from './home.model';
import { VideoPlayerDialogComponent } from 'src/app/@core/dialog/video-player-dialog/video-player-dialog.component';
import { DeleteConfirmationDialogComponent } from 'src/app/@core/dialog/delete-confirmation/delete-confirmation-dialog/delete-confirmation-dialog.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  empId!: string | null
  newInterViewDetails: IinterviewDetails | undefined
  employeesInterviewData: IinterviewDetails[] = []
  formInterviewFlag: boolean = true
  count!: number
  date!: Date
  techStacks: string[] = ["MERN", "MEAN", "React", "Angular", "Node"]
  bdes: Ibdes[] = []
  rounds: string[] = ["Screening", "Tech 1", "Tech 2", "Tech 3", "Manager"]
  statuses: string[] = ["Waiting", "Cleared", "Failed", "Hold", "Cancelled"]
  filterData!: FormGroup
  displayedColumns: string[] = ["No", "date", "techStack", "bde", "round", "status", "action"];
  columnsToDisplay: string[] = this.displayedColumns.slice();
  interviewData!: ItableData[]
  data!: MatTableDataSource<any>;
  clearIcon: boolean = false
  filterParameter!: string
  interviewDate = new Date();
  constructor(private interviewDetailsRef: InterviewDetailsService, public dialog: MatDialog, private interviewServiceRef: InterviewDetailsService, public infoDialog: MatDialog) {
    this.getBdeData()
    
  }

  // @ViewChild(MatSelect) matSelect: MatSelect | undefined;
  

  ngAfterViewInit(): void {
    this.showtableData()

    // if (this.matSelect) {
    //   this.matSelect.open();
    // }  
  }

  ngOnInit(): void {
    this.filterData = new FormGroup({
      start: new FormControl(""),
      end: new FormControl(""),
      techStack: new FormControl(""),
      bde: new FormControl(""),
      round: new FormControl(""),
      status: new FormControl("")
    })
    this.showtableData()

  }


  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  getBdeData(): void {
    this.interviewServiceRef.bdeData().subscribe((result) => {
      this.bdes = result as Ibdes[]
    })
  }
  openVideoDialog(videoLink: any): void {
    const dialogRef = this.infoDialog.open(VideoPlayerDialogComponent, { disableClose: true, data: { link: videoLink } });
    dialogRef.afterClosed().subscribe((result: any) => {
      this.showtableData()
    });

  }

  addInterviewDetails(): void {
    const dialogRef = this.infoDialog.open(AddInterviewFormComponent, { disableClose: true, data: { editflag: true } });
    dialogRef.afterClosed().subscribe(() => {
      this.showtableData()
    });
  }
  information(newInterViewDetails: IinterviewDetails): void {
    const dialogRef = this.infoDialog.open(InfoDetailsComponent, { disableClose: true, data: { ...newInterViewDetails } });
    dialogRef.afterClosed().subscribe();
  }
  edit(newInterViewDetails: IinterviewDetails): void {
    console.log("newInterViewDetails", newInterViewDetails);

    let validDate = newInterViewDetails.date
    const changeDate = new Date(validDate)
    const dialogRef = this.infoDialog.open(AddInterviewFormComponent, { disableClose: true, data: { ...newInterViewDetails, date: changeDate, editflag: false } });
    dialogRef.afterClosed().subscribe(() => {
      dialogRef.close()
      this.showtableData()
    });
  }
  delete(id: string): void {

    const dialogRef1 = this.dialog.open(DeleteConfirmationDialogComponent, {
      disableClose: true,
    });

    dialogRef1.afterClosed().subscribe(result => {
      dialogRef1.close()
      if (result) {
        this.interviewServiceRef.deleteData(id).subscribe((result) => {
          this.showtableData()
        })
      }
    })
  }
  showtableData(): void {
    let empId = localStorage.getItem('empId') || null;
    this.interviewDetailsRef.getAllData(empId).subscribe(result => {
      console.log("result",result);
      
      this.employeesInterviewData = []
      this.interviewData = []
      this.employeesInterviewData = result as IinterviewDetails[]
      if (this.employeesInterviewData != null) {
        this.employeesInterviewData.forEach((element: IinterviewDetails, index: number): any => {
          // console.log("element",element.resource);
          
          // localStorage.setItem("resource", element.resource);
          this.interviewData.push({ ...element, "No": index + 1, action: "editDElete", date: element.date })
        })
      } else {
        this.interviewData = []
      }
      this.data = new MatTableDataSource(this.interviewData)
      this.data.paginator = this.paginator;
      this.data.sort = this.sort;
    })
  }


  //  FilterData() {  
  //   console.log('ffff',this.filterData.value);

  //   this.clearIcon = true
  //   this.filterData.value
  //   let empId = localStorage.getItem('empId') || null; 
  // //   this.interviewDetailsRef.filterData(empId,this.filterData.value.bde,this.filterData.value.round,
  // //     this.filterData.value.status,this.filterData.value.techstack,
  // //     this.filterData.value.start,this.filterData.value.end).subscribe((result)=>{
  // // console.log("filter result",result);

  // //     })
  // }
  FilterData(): void {
    this.clearIcon = true
    let start = this.filterData.value.start
    let receviedRangeDate = ""
    let startRangeDate = ""
    let EndRangeDate = ""
    let end = this.filterData.value.end
    let count = 1
    if (start && end) {
      let startYear = start.getFullYear();
      let startMonth = ((start.getMonth() + 1) < 10) ? ("0" + (start.getMonth() + 1)) : (start.getMonth() + 1);
      let startDate = (start.getDate() < 10) ? ("0" + start.getDate()) : start.getDate();
      startRangeDate = `${startYear}-${startMonth}-${startDate}`
      let endYear = end.getFullYear();
      let endMonth = ((end.getMonth() + 1) < 10) ? ("0" + (end.getMonth() + 1)) : (end.getMonth() + 1);
      let endDate = (end.getDate() < 10) ? ("0" + end.getDate()) : end.getDate();
      EndRangeDate = `${endYear}-${endMonth}-${endDate}`
    }
    const allFilterData = this.interviewData.filter((element: ItableData): any => {
      if (start && end) {
        const recevied = new Date(element.date)
        let receviedYear = recevied.getFullYear();
        let receviedMonth = ((recevied.getMonth() + 1) < 10) ? ("0" + (recevied.getMonth() + 1)) : (recevied.getMonth() + 1);
        let receviedDate = (recevied.getDate() < 10) ? ("0" + recevied.getDate()) : recevied.getDate();
        receviedRangeDate = `${receviedYear}-${receviedMonth}-${receviedDate}`
      }
      if ((this.filterData.value.start == "" && this.filterData.value.end == "") || (receviedRangeDate >= startRangeDate && receviedRangeDate <= EndRangeDate)) {
        if (this.filterData.value.techStack === "" || element.techStack === this.filterData.value.techStack) {
          if (this.filterData.value.bde === "" || element.bde === this.filterData.value.bde) {
            if (this.filterData.value.round === "" || this.filterData.value.round === element.round) {
              if (this.filterData.value.status === "" || this.filterData.value.status === element.status) {
                element.No = count++
                return element
              }
            }
          }
        }
      }
    })
    this.data = new MatTableDataSource(allFilterData)
    this.data.paginator = this.paginator;
    this.data.sort = this.sort;
  }

  clearFilterData(): void {
    this.clearIcon = false
    this.filterData.reset()
    this.showtableData()
  }
}
