import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgricoleComponent } from './agricole.component';

describe('AgricoleComponent', () => {
  let component: AgricoleComponent;
  let fixture: ComponentFixture<AgricoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgricoleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgricoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
