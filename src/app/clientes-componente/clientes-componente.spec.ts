import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientesComponente } from './clientes-componente';

describe('ClientesComponente', () => {
  let component: ClientesComponente;
  let fixture: ComponentFixture<ClientesComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientesComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientesComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
