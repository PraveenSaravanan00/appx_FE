export interface ItableData{
    No?:number,
id:number,
resource:string,
bde:string,
date:Date,
techStack:string,
experience:string,
round:string,
vendor:string,
interviewer:string,
client:string,
status:string, 
recording:string,
feedback:string,
uuid:number,
time:time,
action?:string,
}

export interface IinterviewDetails{
    No:number,
    action:string,
    appxRegister:null,
    bde:string,
    client:string,
    date:Date,
    experience:string,
    feedback:string,
    id:number,
    interviewer:string,
    recording:string,
    resource:string,
    round:string,
    status:string, 
    techStack:string,
    uuid:number,
    time:time
    vendor:string,
}
interface time{
    id:number,
    hour:number,
    minute:number
}

export interface Ibdes{
    id:number,
    name:string,
    email:string,
    phone:string,
    branch:string
}

