import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VenteagriComponent } from './venteagri.component';

describe('VenteagriComponent', () => {
  let component: VenteagriComponent;
  let fixture: ComponentFixture<VenteagriComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VenteagriComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VenteagriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
