import { Component, computed, inject, input, output, signal } from '@angular/core';
import { ArcanoService } from '../../services/arcano-service';
import { FechaNacimientoInput } from '../../models/arcano.model';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-formulario-fecha',
  imports: [FormsModule],
  templateUrl: './formulario-fecha.component.html',
})
export class FormularioFechaComponent {

  private readonly arcanoService = inject(ArcanoService)

  readonly meses = this.arcanoService.obtenerMeses()

  readonly cargando = input(false)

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
    this.arcanoService.esFechaNacimientoValida(this.dia() ?? NaN, this.mes() ?? NaN)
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

  reiniciar(): void {
    this.dia.set(null);
    this.mes.set(null);
    this.intentoEnvio.set(false);
  }

}
