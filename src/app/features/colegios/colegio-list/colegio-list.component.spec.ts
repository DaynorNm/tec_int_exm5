import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColegioListComponent } from './colegio-list.component';

describe('ColegioListComponent', () => {
  let component: ColegioListComponent;
  let fixture: ComponentFixture<ColegioListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColegioListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColegioListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
