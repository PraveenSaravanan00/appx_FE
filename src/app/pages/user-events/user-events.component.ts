import { Component, signal, ChangeDetectorRef } from '@angular/core';
// import { CalendarOptions, DateSelectArg, EventClickArg, EventApi } from '@fullcalendar/core';
// import interactionPlugin from '@fullcalendar/interaction';
// import dayGridPlugin from '@fullcalendar/daygrid';
// import timeGridPlugin from '@fullcalendar/timegrid';
// import listPlugin from '@fullcalendar/list';
// import { INITIAL_EVENTS, createEventId } from './event-utils';

@Component({
  selector: 'app-user-events',
  templateUrl: './user-events.component.html',
  styleUrls: ['./user-events.component.scss']
})
export class UserEventsComponent {
  // calendarVisible = signal(true);
  // calendarOptions = signal<CalendarOptions>({
  //   plugins: [
  //     interactionPlugin,
  //     dayGridPlugin,
  //     timeGridPlugin,
  //     listPlugin,
  //   ],
  //   headerToolbar: {
  //     left: 'prev,next today',
  //     center: 'title',
  //     right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
  //   },
  //   initialView: 'dayGridMonth',
  //   initialEvents: INITIAL_EVENTS, // alternatively, use the `events` setting to fetch from a feed
  //   weekends: true,
  //   editable: true,
  //   selectable: true,
  //   selectMirror: true,
  //   dayMaxEvents: true,
  //   select: this.handleDateSelect.bind(this),
  //   eventClick: this.handleEventClick.bind(this),
  //   eventsSet: this.handleEvents.bind(this)
  //   /* you can update a remote database when these fire:
  //   eventAdd:
  //   eventChange:
  //   eventRemove:
  //   */
  // });
  
  // currentEvents = signal<EventApi[]>([]);

  // constructor(private changeDetector: ChangeDetectorRef) {
  //   console.log("calendarOptions",this.calendarOptions);

  // }

  // handleCalendarToggle() {
  //   this.calendarVisible.update((bool) => !bool);
  // }

  // handleWeekendsToggle() {
  //   this.calendarOptions.mutate((options) => {
  //     options.weekends = !options.weekends;
  //   });
  // }

  // handleDateSelect(selectInfo: DateSelectArg) {
  //   const title = prompt('Please enter a new title for your event');
  //   const calendarApi = selectInfo.view.calendar;

  //   calendarApi.unselect(); // clear date selection

  //   if (title) {
  //     calendarApi.addEvent({
  //       id: createEventId(),
  //       title,
  //       start: selectInfo.startStr,
  //       end: selectInfo.endStr,
  //       allDay: selectInfo.allDay
  //     });
  //     // calendarApi.addEvent({
  //     //   id: createEventId(),
  //     //   title,
  //     //   start: selectInfo.startStr,
  //     //   end: selectInfo.endStr,
  //     //   allDay: selectInfo.allDay
  //     // });
  //   }
  //   console.log("calendarApi",calendarApi);

  // }
  // // handleEventClick(clickInfo:EventClickArg) {
  // //   const eventTitle = clickInfo.event.title;
  // //   const eventOptions = `What would you like to do with the event '${eventTitle}'?\n1. Edit\n2. Delete\n3. Cancel`;
  // //   const userChoice = prompt(eventOptions);
  
  // //   switch (userChoice) {
  // //     case '1':
  // //       const newTitle = prompt('Enter the new title for the event:', eventTitle);
  // //       if (newTitle) {
  // //         clickInfo.event.setProp('title', newTitle);
  // //       }
  // //       break;
  // //     case '2':
  // //       if (confirm(`Are you sure you want to delete the event '${eventTitle}'?`)) {
  // //         clickInfo.event.remove();
  // //       }
  // //       break;
  // //     default:
  // //       // Cancel or invalid choice
  // //       break;
  // //   }
  // // }
  
  // handleEventClick(clickInfo: EventClickArg) {
  //   console.log("clickInfo",clickInfo);
    
  //   const eventTitle = clickInfo.event.title;
  //   // if (confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'`)) {
  //   //   clickInfo.event.remove();
  //   // }
  // const newTitle = prompt('Enter the new title for the event:', eventTitle);
  // if (newTitle) {
  //   clickInfo.event.setProp('title', newTitle);
  // }
  // }

  // handleEvents(events: EventApi[]) {
  //   this.currentEvents.set(events);
  //   this.changeDetector.detectChanges(); // workaround for pressionChangedAfterItHasBeenCheckedError
  // }
}
