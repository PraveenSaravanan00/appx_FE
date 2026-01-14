import { Component } from '@angular/core';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent } from '@angular/material/chips';
import { Observable, startWith, map } from 'rxjs';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { ElementRef, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { UserProfileService } from 'src/services/user-profile.service';

@Component({
  selector: 'app-add-skills',
  templateUrl: './add-skills.component.html',
  styleUrls: ['./add-skills.component.scss']
})
export class AddSkillsComponent {
  separatorKeysCodes: number[] = [ENTER, COMMA];
  skillCtrl = new FormControl('');
  filteredSkills: Observable<string[]>;
  skills: string[] = [];
  allskills: string[] = ['Adobe CF', 'ReactJS', 'React Native', 'Angular', 'NodeJS', 'ExpressJS', 'Python', 'MSSQL', 'MongoDB', 'Dot Net'];
  @ViewChild('skillInput') skillInput!: ElementRef<HTMLInputElement>;

  announcer = inject(LiveAnnouncer);
  constructor(private dialogRef1: MatDialogRef<AddSkillsComponent>, private FormBuilderRef: FormBuilder, private httpRef: UserProfileService) {
    this.filteredSkills = this.skillCtrl.valueChanges.pipe(
      startWith(null),
      map((skill: string | null) => (skill ? this._filter(skill) : this.allskills.slice())),
    );
  }

  ngOnInit(){
    this.skillView()
  }
temp:any
  skillView(){
    this.httpRef.userView('skills').subscribe((result)=>{
      if(result!=null){
        this.temp= result

        for (let i=0; i<this.temp.length;i++){
          this.skills.push(this.temp[i].skill)

        }
      }else{
        this.skills=[]
      }
      
    })
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value) {
      this.skills.push(value);
    }
    event.chipInput!.clear();
    this.skillCtrl.setValue(null);
  }

  remove(skill: string): void {
    const index = this.skills.indexOf(skill);
    if (index >= 0) {
      this.skills.splice(index, 1);
      this.announcer.announce(`Removed ${skill}`);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.skills.push(event.option.viewValue);
    this.skillInput.nativeElement.value = '';
    this.skillCtrl.setValue(null);
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.allskills.filter(skill => skill.toLowerCase().includes(filterValue));
  }

  skillSubmit(): void {


    this.httpRef.deleteData('Skills',this.httpRef.id).subscribe((result)=>{
      
    })


    let temp = this.skills
    for(let i=0; i<temp.length;i++){
      this.httpRef.addNewData('Skills', { skill: temp[i], uuid:this.httpRef.id }).subscribe(result => {
        
      })
      
    }
    this.dialogRef1.close()
    
  }

  cancel(): void {
    this.dialogRef1.close()
  }
}
