import { Injectable } from '@angular/core';
import { Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todosArr : Array<Itodo> =[
    {
      todoItem :'Dairy Milk',
      todoId:'123'
    },
    {
      todoItem:'Dark-Chocolate',
      todoId:'124'
    }
  ]
  constructor() { }

  editTodo$ : Subject<Itodo> = new Subject()
 
    CreateTodo(todo:Itodo):Observable<Itodo>{
         this.todosArr.push(todo)
         return of(todo)
    }

    fetchAllTodos ():Observable<Itodo[]>{
        return of(this.todosArr)
    }

    updateTodo(updatedObj : Itodo): Observable<Itodo>{
        let getIndex = this.todosArr.findIndex(t => t.todoId === updatedObj.todoId)
        this.todosArr[getIndex]= updatedObj
        return of(updatedObj)

    }
     RemoveTodo(id :string): Observable<string>{
        let getIndex  = this.todosArr.findIndex(t => t.todoId === id)
        this.todosArr.splice(getIndex,1)
        return of(id)
        
     }
}
