import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShopCore } from './shop-core';

describe('ShopCore', () => {
  let component: ShopCore;
  let fixture: ComponentFixture<ShopCore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopCore],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopCore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
