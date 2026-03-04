import { Component } from '@angular/core';
import { LeaveType } from '../../../interfaces/leave-type';
import { LeaveTypeService } from '../../../services/leave-type-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-leave-types',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './leave-types.html',
  styleUrl: './leave-types.css',
})
export class LeaveTypes {
  leaveTypes: LeaveType[] = [];
  getLeaveData:any;
  isEditMode = false;
  selectedId: number | null = null;
  leaveTypeForm: FormGroup;

  constructor(
    private leaveTypeService: LeaveTypeService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.leaveTypeForm = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    totalAllowedDays: [0, [Validators.required, Validators.min(1)]]
  });
  }

  ngOnInit(): void {
    this.resetForm();
    this.loadLeaveTypes();
  }

  loadLeaveTypes() {
    this.leaveTypeService.getAll().subscribe(res=>{
      this.getLeaveData=res;
    })
  }

  onSubmit() {
    if (this.leaveTypeForm.invalid) return;

    if (this.isEditMode && this.selectedId) {
      this.leaveTypeService
        .update(this.selectedId, this.leaveTypeForm.value as LeaveType)
        .subscribe(() => {
          this.resetForm();
          this.loadLeaveTypes();
        });
    } else {
      this.leaveTypeService
        .create(this.leaveTypeForm.value as LeaveType)
        .subscribe(() => {
          this.resetForm();
          this.loadLeaveTypes();
        });
    }
    this.resetForm();
  }

  edit(leaveType: LeaveType) {
    this.isEditMode = true;
    this.selectedId = leaveType.id;

    this.leaveTypeForm.patchValue({
      name: leaveType.name,
      description: leaveType.description,
      totalAllowedDays: leaveType.totalAllowedDays
    });
  }

  delete(id: number) {
    if (!confirm('Are you sure you want to delete?')) return;

    this.leaveTypeService.delete(id)
      .subscribe(() => this.loadLeaveTypes());
  }

  resetForm() {
    this.leaveTypeForm.reset();
    this.isEditMode = false;
    this.selectedId = null;
  }

  logOut(){
    this.router.navigate(['/auth/login']);
  }
}
