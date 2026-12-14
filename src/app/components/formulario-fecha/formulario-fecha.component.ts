import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { ANIO } from '../../config';
import { esFechaNacimientoValida, obtenerMeses } from '../../utils/arcano-calculo';
import { FechaNacimientoInput } from '../../models/arcano.model';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-formulario-fecha',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './formulario-fecha.component.html',
})
export class FormularioFechaComponent {

  readonly meses = obtenerMeses()

  protected readonly anio = ANIO

  readonly consultar = output<FechaNacimientoInput>()

  readonly dia = signal<number | null >(null)
  readonly mes = signal<number | null >(null) 
  readonly intentoEnvio = signal(false)
  
  private readonly diaValido = computed(() => {
    const dia = this.dia();
    return dia !== null && Number.isInteger(dia) && dia >= 1 && dia <= 31;
  });

  private readonly mesValido = computed(() => this.mes() !== null);

  private readonly fechaValida = computed(() =>
    esFechaNacimientoValida(this.dia() ?? NaN, this.mes() ?? NaN)
  );

  readonly diaConError = computed(
    () => this.intentoEnvio() && (!this.diaValido() || (this.mesValido() && !this.fechaValida()))
  );

  readonly mesConError = computed(() => this.intentoEnvio() && !this.mesValido());

  readonly mensajeError = computed(() => {
    if (!this.intentoEnvio()) return '';
    if (!this.diaValido() || !this.mesValido()) {
      return 'Por favor, ingresa un día válido (1–31) y selecciona tu mes para continuar.';
    }
    if (!this.fechaValida()) {
      return 'Ese día no existe en el mes elegido. Revisa tu fecha.';
    }
    return '';
  });

  enviar(): void {
    this.intentoEnvio.set(true);
    if (!this.fechaValida()) return;

    this.consultar.emit({ dia: this.dia()!, mes: this.mes()! });
  }

}
