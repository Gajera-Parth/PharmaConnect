import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashcopyComponent } from './dashcopy.component';

describe('DashcopyComponent', () => {
  let component: DashcopyComponent;
  let fixture: ComponentFixture<DashcopyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashcopyComponent]
    });
    fixture = TestBed.createComponent(DashcopyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
