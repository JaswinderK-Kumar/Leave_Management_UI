export interface LeaveRequest {
    id: number;
  leaveTypeId: number;
  leaveTypeName?: string;
  fromDate: Date;
  toDate: Date;
  reason: string;
  status: string;
  appliedDate: Date;
  userId: string;
  remarks?: string;
}
