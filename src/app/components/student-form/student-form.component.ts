import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/module/std';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent implements OnInit, OnChanges {
  @ViewChild('stdForm', { static: false }) stdForm!: NgForm;

  @Input() editStdObj!: Istd;

  @Output() emitNewStd = new EventEmitter<Istd>();
  @Output() emitUpdateStd = new EventEmitter<Istd>();

  isInEditMode = false;

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editStdObj']?.currentValue && this.stdForm) {
      this.isInEditMode = true;
      this.stdForm.form.patchValue(changes['editStdObj'].currentValue);
    }
  }

  onStdAdd() {
    if (this.stdForm.valid) {
      const stdObj: Istd = {
        ...this.stdForm.value,
        stdId: Date.now(),
      };

      this.emitNewStd.emit(stdObj);
      this.stdForm.reset();
    }
  }

  onUpdate() {
    if (this.stdForm.valid) {
      const updatedObj: Istd = {
        ...this.stdForm.value,
        stdid: this.editStdObj.stdid,
      };

      this.emitUpdateStd.emit(updatedObj);
      this.isInEditMode = false;
      this.stdForm.reset();
    }
  }
}
