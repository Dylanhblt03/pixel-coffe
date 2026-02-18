import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuLiensComponent } from './menu-liens-component';

describe('MenuLiensComponent', () => {
  let component: MenuLiensComponent;
  let fixture: ComponentFixture<MenuLiensComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuLiensComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuLiensComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
