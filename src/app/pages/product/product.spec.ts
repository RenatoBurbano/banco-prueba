import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddModifyProduct } from './product';

describe('Product', () => {
  let component: AddModifyProduct;
  let fixture: ComponentFixture<AddModifyProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddModifyProduct],
    }).compileComponents();

    fixture = TestBed.createComponent(AddModifyProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
