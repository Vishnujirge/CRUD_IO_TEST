import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from 'src/app/module/std';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent implements OnInit {

  @Input() stdList!: Istd[];

  @Output() emitEditStd = new EventEmitter<Istd>();
  @Output() emitDeleteStd = new EventEmitter<string>();

  ngOnInit(): void {}

  onRemove(id: string): void {
    this.emitDeleteStd.emit(id);
  }

  onEdit(std: Istd): void {
    this.emitEditStd.emit(std);
  }
}
