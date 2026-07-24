import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeAppliencesComponent } from './home-appliences.component';

describe('HomeAppliencesComponent', () => {
  let component: HomeAppliencesComponent;
  let fixture: ComponentFixture<HomeAppliencesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeAppliencesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeAppliencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
