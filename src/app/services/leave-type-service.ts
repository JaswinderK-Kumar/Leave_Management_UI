import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LeaveType } from '../interfaces/leave-type';

@Injectable({
  providedIn: 'root',
})
export class LeaveTypeService {
  private apiUrl = 'http://localhost:50111/api/LeaveTypes';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<LeaveType[]>(this.apiUrl);
  }

  create(data: LeaveType) {
    return this.http.post(this.apiUrl, data);
  }

  update(id: number, data: LeaveType) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
