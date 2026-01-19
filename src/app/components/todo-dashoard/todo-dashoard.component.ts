import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { todoArr } from 'src/app/const/todoArr';
import { Itodo } from 'src/app/module/iToso';


@Component({
  selector: 'app-todo-dashoard',
  templateUrl: './todo-dashoard.component.html',
  styleUrls: ['./todo-dashoard.component.scss']
})

export class TodoDashoardComponent implements OnInit {

  constructor(private _snackBar : MatSnackBar) { }

  editTodo !: Itodo

  ngOnInit(): void {
  }

  todoArr : Array<Itodo> = todoArr

  getNewTodo(todo : Itodo){
    this.todoArr.push(todo)

    this._snackBar.open('The todoItem Added Successfully !', 'close', {
            verticalPosition : 'top',
            horizontalPosition : 'center',
            duration : 3000
          })
  } 
  getEditTodo(todo: Itodo){
    this.editTodo = todo
  }

  deleteTodo(id : string){
     let getIndex = this.todoArr.findIndex(t => t.todoId === id)
    if(getIndex > -1){
      this.todoArr.splice(getIndex, 1)
    }
    this._snackBar.open('The todoItem Removed Successfully !', 'close', {
            verticalPosition : 'top',
            horizontalPosition : 'center',
            duration : 3000
          })
  }

   getUpdateTodo(todo : Itodo){
    let getIndex = this.todoArr.findIndex(t => t.todoId === todo.todoId)
   console.log(getIndex)
    this.todoArr[getIndex] = todo
    
  }

  

}