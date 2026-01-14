import { Component, Inject, Injector, Input, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ControlValueAccessor, FormBuilder, FormControl, NgControl, Validators } from '@angular/forms';
import { InterviewDetailsService } from 'src/services/interview-details.service';
import { noop } from "rxjs";
import { NgbDateStruct, NgbDatepicker, NgbPopover, NgbPopoverConfig, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap';
import { DateTimeModel } from "../../models/data-time.model";
import { MAT_MOMENT_DATE_ADAPTER_OPTIONS } from '@angular/material-moment-adapter';
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { Ibdes } from './addinterviewModel';


@Component({
  selector: 'app-add-interview-form',
  templateUrl: './add-interview-form.component.html',
  styleUrls: ['./add-interview-form.component.scss'],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
    { provide: MAT_MOMENT_DATE_ADAPTER_OPTIONS, useValue: { useUtc: true } }
  ]

})
export class AddInterviewFormComponent {
  resource!: string | boolean
  date!: Date
  techStack: string[] = ["MERN", "MEAN", "React", "Angular", "Node"]
  // bdes!: Ibdes[]
  bdes!: Ibdes[]
  round: string[] = ["Screening", "Tech Round 1", "Tech Round 2", "Tech Round 3", "Manager"]
  status: string[] = ["Waiting", "Cleared", "Failed", "Hold", "Cancelled"]
  cc_holders: string[] = ["praveen.s@mitrahsoft.com", "leninbevan.c@mitrahsoft.com"]


  months: string[] = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11"]
  years: string[] = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10"]
  resourceValue!: string | null
  formattedDate: string = ""
  meridian = true;
  experience!: string
  empId!: string | null
  newInterViewDetails: any
  employeesInterviewData: any
  flag!: boolean
  formatDate!: any
  validDate!: any;
  interviewDateTime = new Date().toISOString().substring(0, 16);
  addInterviewFlag: boolean = true
  updateInterviewFlag: boolean = false
  InterviewForm = this.FormBuilderRef.group({
    cc: new FormControl(""),
    resource: new FormControl("", [Validators.required]),
    date: new FormControl(new Date(), [Validators.required]),
    techStack: new FormControl("", [Validators.required]),
    months: new FormControl("", [Validators.required]),
    years: new FormControl("", [Validators.required]),
    bde: new FormControl("", [Validators.required]),
    round: new FormControl("", [Validators.required]),
    vendor: new FormControl(""),
    interviewer: new FormControl("", [Validators.required]),
    client: new FormControl("", [Validators.required]),
    status: new FormControl("", [Validators.required]),
    recording: new FormControl('', [Validators.required]),
    feedback: new FormControl("", [Validators.required]),
  })
  displayedColumns: string[] = ["#", "date", "techStack", "bde", "vendor", "round", "action"];
  columnsToDisplay: string[] = this.displayedColumns.slice();
  interviewData: any
  @Input() dateString!: string;
  @Input() hourStep = 1;
  @Input() minuteStep = 15;
  @Input() secondStep = 30;
  @Input() seconds = true;
  @Input() disabled = false;
  public showTimePickerToggle = false;
  public datetime: DateTimeModel = new DateTimeModel();
  public firstTimeAssign = true;
  @ViewChild(NgbDatepicker, { static: true })
  private dp!: NgbDatepicker;
  @ViewChild(NgbPopover, { static: true })
  private popover!: NgbPopover;
  private onTouched: () => void = noop;
  private onChange: (_: any) => void = noop;
  public ngControl!: NgControl;
  constructor(private config: NgbPopoverConfig, private addinterviewDetailsRef: MatDialogRef<AddInterviewFormComponent>, private inj: Injector, @Inject(MAT_DIALOG_DATA) public data: any, private FormBuilderRef: FormBuilder, private interviewDetailsRef: InterviewDetailsService, public infoDialog: MatDialog) {
    config.autoClose = "outside";
    config.placement = "auto";
    this.resourceValue = localStorage.getItem('resource') || null;
    this.InterviewForm.patchValue({ resource: this.resourceValue })
    this.flag = this.data.editflag
    this.getBdeData()
    this.editData()


  }



  // ngAfterViewInit(): void {
  //   this.popover.hidden.subscribe($event => {
  //     this.showTimePickerToggle = false;
  //   });
  // }

  writeValue(newModel: string): void {
    if (newModel) {
      this.datetime = Object.assign(
        this.datetime,
        DateTimeModel.fromLocalString(newModel)
      );
      this.dateString = newModel;
      this.setDateStringModel();
    } else {
      this.datetime = new DateTimeModel();
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  toggleDateTimeState($event: any): void {
    this.showTimePickerToggle = !this.showTimePickerToggle;
    $event.stopPropagation();
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInputChange($event: any): void {
    const value = $event.target.value;
    const dt = DateTimeModel.fromLocalString(value);
    if (dt) {
      this.datetime = dt;
      this.setDateStringModel();
    } else if (value.trim() === "") {
      this.datetime = new DateTimeModel();
      this.dateString = "";
      this.onChange(this.dateString);
    } else {
      this.onChange(value);
    }
  }

  onDateChange($event: string | NgbDateStruct, dp: NgbDatepicker): void {
    const date = new DateTimeModel($event);
    if (!date) {
      this.dateString = this.dateString;
      return;
    }
    if (!this.datetime) {
      this.datetime = date;
    }
    this.datetime.year = date.year;
    this.datetime.month = date.month;
    this.datetime.day = date.day;
    const adjustedDate = new Date(this.datetime.toString());
    if (this.datetime.timeZoneOffset !== adjustedDate.getTimezoneOffset()) {
      this.datetime.timeZoneOffset = adjustedDate.getTimezoneOffset();
    }
    this.setDateStringModel();
  }

  onTimeChange(event: NgbTimeStruct): void {
    this.datetime.hour = event.hour;
    this.datetime.minute = event.minute;
    this.datetime.second = event.second;

    this.setDateStringModel();
  }

  setDateStringModel(): void {
    this.dateString = this.datetime.toString();

    if (!this.firstTimeAssign) {
      this.onChange(this.dateString);
    } else {
      if (this.dateString !== null) {
        this.firstTimeAssign = false;
      }
    }
  }

  inputBlur($event: any): void {
    this.onTouched();
  }
  editData(): void {
    if (this.flag === false) {
      this.updateInterviewFlag = true
      this.addInterviewFlag = false
      let months = this.data.experience.slice(3)
      let years = this.data.experience.slice(0, 2)
      let interviewDate = this.data.date as Date
      const validDate = new Date(interviewDate);
      let validDateYear = validDate.getFullYear();
      let validDateMonth = ((validDate.getMonth() + 1) < 10) ? ("0" + (validDate.getMonth() + 1)) : (validDate.getMonth() + 1);
      let validDateDate = (validDate.getDate() < 10) ? ("0" + validDate.getDate()) : validDate.getDate();
      let validDateRangeDate = `${validDateYear}-${validDateMonth}-${validDateDate}`
      const changeDate = new Date(validDateRangeDate)
      const datetime = changeDate.toISOString() as unknown as string
      const [datePart, timePart] = datetime.split('T');
      let interviewtimeDate = `${datePart}T${this.data.time.hour}:${this.data.time.minute}`
      this.InterviewForm.setValue({
        resource: this.data.resource,
        vendor: this.data.vendor,
        date: interviewtimeDate as unknown as Date,
        techStack: this.data.techStack,
        months: months,
        years: years,
        bde: this.data.bde,
        round: this.data.round,
        interviewer: this.data.interviewer,
        client: this.data.client,
        status: this.data.status,
        recording: this.data.recording,
        feedback: this.data.feedback,
        cc: ''
      })
    }
  }
  getBdeData(): void {
    this.interviewDetailsRef.bdeData().subscribe((result) => {
      this.bdes = result as Ibdes[]
    })
  }



  mailsend(data: any) {


    if (data.bde === "dineshkumar.s@mitrahsoft.com") {
      let tempData
      if (data.cc.length == 1) {
        tempData = {
          // cc_holder1: "gopinath.m@mitrahsoft.com",
          cc_holder1:"princekumar.bc1197@gmail.com",

          cc_holder2: data.cc[0],
          // mail_id: data.bde,
          mail_id:"princekumar1197@gmail.com",
          time_slot:data.date.slice(11),
          interviewer: data.resource,
          client: data.client,
          date: data.date.slice(0, 10),
          techStack: data.techStack,
          round: data.round,
          experience: `${data.years}.${data.months} Years`,
          bde: data.bde,
          recording: data.recording
        }

        this.interviewDetailsRef.interviewMailSend(tempData).subscribe((result:any)=>{null})
      }else if(data.cc.length==2){
        tempData = {
          // cc_holder1: "gopinath.m@mitrahsoft.com",
          cc_holder1:"princekumar.bc1197@gmail.com",

          cc_holder2: data.cc[0],
          cc_holder3:data.cc[1],
          // mail_id: data.bde,
          mail_id:"princekumar1197@gmail.com",
          time_slot:data.date.slice(11),
          interviewer: data.resource,
          client: data.client,
          date: data.date.slice(0, 10),
          techStack: data.techStack,
          round: data.round,
          experience: `${data.years}.${data.months} Years`,
          bde: data.bde,
          recording: data.recording
        }
        this.interviewDetailsRef.interviewMailSend(tempData).subscribe((result:any)=>{null})

      }



    }else if(data.bde === "gopinath.m@mitrahsoft.com"){
      let tempData
      if (data.cc.length == 1) {
        tempData = {
          // cc_holder1: "dineshkumar.s@mitrahsoft.com",
          cc_holder1:"princekumar1197@gmail.com",
          cc_holder2: data.cc[0],
          // mail_id: data.bde,
          mail_id:"princekumar.bc1197@gmail.com",
          time_slot:data.date.slice(11),
          interviewer: data.resource,
          client: data.client,
          date: data.date.slice(0, 10),
          techStack: data.techStack,
          round: data.round,
          experience: `${data.years}.${data.months} Years`,
          bde: data.bde,
          recording: data.recording
        }

        this.interviewDetailsRef.interviewMailSend(tempData).subscribe((result:any)=>{null})
      }else if(data.cc.length==2){
        tempData = {
          // cc_holder1: "dineshkumar.s@mitrahsoft.com",
          cc_holder1:"princekumar1197@gmail.com",

          cc_holder2: data.cc[0],
          cc_holder3:data.cc[1],
          // mail_id: data.bde,
          mail_id:"princekumar.bc1197@gmail.com",
          time_slot:data.date.slice(11),
          interviewer: data.resource,
          client: data.client,
          date: data.date.slice(0, 10),
          techStack: data.techStack,
          round: data.round,
          experience: `${data.years}.${data.months} Years`,
          bde: data.bde,
          recording: data.recording
        }
        this.interviewDetailsRef.interviewMailSend(tempData).subscribe((result:any)=>{null})

      }
    }
    console.log('data called', data);

    // {
    //   bde: "dineshkumar.s@mitrahsoft.com"
    //   cc: ['Waiting', 'Failed']
    //   client: "test"
    //   date: "2024-05-08T16:55"
    //   feedback: "good"
    //   interviewer: "test"
    //   months: "04"
    //   recording: "test"
    //   resource: "prince BC"
    //   round: "Tech Round 1"
    //   status: "Failed"
    //   techStack: "Node"
    //   vendor: "test"
    //   years: "02"
    // }




    // { public string? cc_holder1 { get; set; }

    // public string? cc_holder2 { get; set; }


    // public string? cc_holder3 { get; set; }


    // public string mail_id { get; set; }
    // public string interviewer { get; set; }

    // public string client { get; set; }

    // public string date { get; set; }

    // public string techStack { get; set; }

    // public string round { get; set; }

    // public string experience { get; set; }

    // public string bde { get; set; }

    // public string recording { get; set; }}




  }


  submitForm(): void {
    this.InterviewForm.markAllAsTouched();
    if (this.InterviewForm.valid) {
      this.updateInterviewFlag = false
      this.addInterviewFlag = true
      if (this.flag) {

        if (this.InterviewForm.value.cc) {
          this.mailsend(this.InterviewForm.value)
        }

        this.empId = localStorage.getItem('empId') || null;
        this.experience = this.InterviewForm.value.years + ":" + this.InterviewForm.value.months
        let interviewDate = this.InterviewForm.value.date as Date
        const datetime = interviewDate as unknown as string
        const [datePart, timePart] = datetime.split('T');
        const [hours, minutes] = timePart.split(":")
        let interviewTime = { "hour": hours, "minute": minutes }
        const validDate = new Date(interviewDate);
        let validDateYear = validDate.getFullYear();
        let validDateMonth = ((validDate.getMonth() + 1) < 10) ? ("0" + (validDate.getMonth() + 1)) : (validDate.getMonth() + 1);
        let validDateDate = (validDate.getDate() < 10) ? ("0" + validDate.getDate()) : validDate.getDate();
        let validDateRangeDate = `${validDateYear}-${validDateMonth}-${validDateDate}`
        const changeDate = new Date(validDateRangeDate)
        this.newInterViewDetails = { ...this.InterviewForm.value, date: changeDate.toISOString(), "time": interviewTime, "experience": this.experience, uuid: this.empId }
        delete this.newInterViewDetails.Years;
        delete this.newInterViewDetails.Months;
        this.interviewDetailsRef.addInterviewData(this.newInterViewDetails).subscribe()
        this.addinterviewDetailsRef.close()
      } else {
        this.empId = localStorage.getItem('empId') || null;
        this.experience = this.InterviewForm.value.years + ":" + this.InterviewForm.value.months
        let interviewDate = this.InterviewForm.value.date as Date
        const datetime = interviewDate as unknown as string
        const [datePart, timePart] = datetime.split('T');
        const [hours, minutes] = timePart.split(":")
        let interviewTime = { "id": this.data.time.id, "hour": hours, "minute": minutes }
        const validDate = new Date(interviewDate);
        let validDateYear = validDate.getFullYear();
        let validDateMonth = ((validDate.getMonth() + 1) < 10) ? ("0" + (validDate.getMonth() + 1)) : (validDate.getMonth() + 1);
        let validDateDate = (validDate.getDate() < 10) ? ("0" + validDate.getDate()) : validDate.getDate();
        let validDateRangeDate = `${validDateYear}-${validDateMonth}-${validDateDate}`
        const changeDate = new Date(validDateRangeDate)
        const newInterViewDetails = { ...this.InterviewForm.value, "experience": this.experience, "time": interviewTime, date: changeDate, uuid: this.empId, id: this.data.id }
        delete newInterViewDetails.years;
        delete newInterViewDetails.months;
        this.interviewDetailsRef.updateData(this.data.id, newInterViewDetails).subscribe()
        this.addinterviewDetailsRef.close()
      }
    }
  }
}
