import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDahsboardComponent } from './post-dahsboard.component';

describe('PostDahsboardComponent', () => {
  let component: PostDahsboardComponent;
  let fixture: ComponentFixture<PostDahsboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDahsboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDahsboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
