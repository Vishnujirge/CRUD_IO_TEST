import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoDashoardComponent } from './todo-dashoard.component';

describe('TodoDashoardComponent', () => {
  let component: TodoDashoardComponent;
  let fixture: ComponentFixture<TodoDashoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoDashoardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoDashoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
