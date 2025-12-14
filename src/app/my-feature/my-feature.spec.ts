import { ComponentFixture, TestBed } from '@angular/core/testing';

import {MyFeature} from './my-feature';

describe('MyFeature', () => {
  let component: MyFeature;
  let fixture: ComponentFixture<MyFeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyFeature]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyFeature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
