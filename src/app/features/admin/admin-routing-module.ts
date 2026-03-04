import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LeaveTypes } from './leave-types/leave-types';
import { LeaveRequests } from './leave-requests/leave-requests';

const routes: Routes = [
  { path: '', component: LeaveTypes },
  { path: 'leave-types', component: LeaveTypes },
  { path: 'leave-requests', component: LeaveRequests }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
