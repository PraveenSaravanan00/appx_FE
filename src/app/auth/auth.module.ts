import { NgModule } from "@angular/core";
import { LoginComponent } from './login/login.component';
import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";
import { AuthComponent } from "./auth.component";
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {FormsModule,ReactiveFormsModule} from '@angular/forms';
import { ActiveGuard } from "src/guard-active.guard";
import { newActivate } from "src/new-active.guard";

import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';


const router:Routes=[
    {
        path:'',component:AuthComponent,
        canActivate:[newActivate],
        children:[
            {path:'login',component:LoginComponent},
            {path: '',redirectTo: 'login',pathMatch: 'full'},
        ]
    }
]

@NgModule({
    declarations: [ 
        LoginComponent,
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(router),
        MatCardModule,
        MatButtonModule,
        MatDividerModule,
        MatInputModule,
        MatFormFieldModule,
        MatIconModule,
        MatCheckboxModule,
        FormsModule,
        ReactiveFormsModule,
        MatProgressSpinnerModule,
        

    ],
    exports: []
})

export class AuthModule { }