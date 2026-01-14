import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { ActiveGuard } from 'src/guard-active.guard';
import { WildCardComponent } from './wild-card/wild-card.component';
import { newActivate } from 'src/new-active.guard';


const auth = () => import('./auth/auth.module').then(x => x.AuthModule)
const pages = () => import('./pages/pages.module').then(x => x.PagesModule)

const routes: Routes = [

  {
    path: "", component: LoginComponent,
  },
  {
    path: 'user', loadChildren: pages
  },
  {
    path: 'login', loadChildren: auth,
  },
  {
    path: '**', component: WildCardComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
