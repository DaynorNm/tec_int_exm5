import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColegioFormComponent } from './colegio-form.component';

describe('ColegioFormComponent', () => {
  let component: ColegioFormComponent;
  let fixture: ComponentFixture<ColegioFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColegioFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColegioFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
