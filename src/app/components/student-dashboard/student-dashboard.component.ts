import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { studentsData } from 'src/app/const/stdArr';
import { Istd } from 'src/app/module/std';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  stdArr: Istd[] = studentsData;
  editstd!: Istd;

  constructor(private _snackBar: MatSnackBar) {}

  ngOnInit(): void {}

  getnewStd(std: Istd) {
    this.stdArr.push(std);
    this._snackBar.open(`The new student with id ${std.stdid} is created successfully !!!`, 'Close', {
      duration: 3000,
    });
  }

  getRemoveId(id: string) {
    const index = this.stdArr.findIndex(std => std.stdid === id);
    if (index > -1) {
      this.stdArr.splice(index, 1);
      this._snackBar.open(`The student with id ${id} is removed successfully`, 'Close', {
        duration: 3000,
      });
    }
  }

  getEditstd(std: Istd) {
    this.editstd = { ...std };
  }

  getUpdatedstd(std: Istd) {
    const index = this.stdArr.findIndex(s => s.stdid === std.stdid);
    if (index > -1) {
      this.stdArr[index] = std;
      this._snackBar.open(`The student with id ${std.stdid} is updated successfully`, 'Close', {
        duration: 3000,
      });
    }
  }
}
