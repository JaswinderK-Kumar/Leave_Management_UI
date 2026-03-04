import { Component, OnInit } from '@angular/core';
import { LeaveType } from '../../../interfaces/leave-type';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LeaveTypeService } from '../../../services/leave-type-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-apply-leave',
imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './apply-leave.html',
  styleUrl: './apply-leave.css',
})
export class ApplyLeave implements OnInit {
   leaveForm!: FormGroup;
  leaveTypes: LeaveType[] = [];
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private leaveTypeService: LeaveTypeService
  ) {this.leaveForm = this.fb.group({
    leaveTypeId: [null, Validators.required],
    fromDate: [null, Validators.required],
    toDate: [null, Validators.required],
    reason: ['', Validators.required]
  });}

  

  ngOnInit(): void {
    this.leaveTypeService.getAll().subscribe({
      next: res => this.leaveTypes = res
    });
  }

  onSubmit() {
    if (this.leaveForm.invalid) return;
    const from = new Date(this.leaveForm.value.fromDate);
    const to = new Date(this.leaveForm.value.toDate);

    if (to < from) {
      alert("To Date cannot be earlier than From Date");
      return;
    }

    this.isSubmitting = true;

    this.leaveTypeService.create(this.leaveForm.value).subscribe({
      next: () => {
        alert("Leave applied successfully");
        this.leaveForm.reset();
        this.isSubmitting = false;
      },
      error: () => {
        alert("Failed to apply leave");
        this.isSubmitting = false;
      }
    });
  }
}