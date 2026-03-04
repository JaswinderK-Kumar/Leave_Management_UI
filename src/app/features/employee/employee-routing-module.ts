import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApplyLeave } from './apply-leave/apply-leave';
import { MyLeaves } from './my-leaves/my-leaves';

const routes: Routes = [
  { path: '', component: ApplyLeave },
    { path: 'apply-leave', component: ApplyLeave },
    { path: 'my-leaves', component: MyLeaves }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
