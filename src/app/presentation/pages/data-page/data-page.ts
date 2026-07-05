import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { TrainingPlanStore } from '../../../application/training-plan/training-plan.store';

@Component({
  selector: 'fit-data-page',
  standalone: true,
  templateUrl: './data-page.html'
})
export class DataPage {
  private readonly store = inject(TrainingPlanStore);

  readonly canPersist = this.store.canPersist;

  private readonly importInput = viewChild.required<ElementRef<HTMLInputElement>>('importFile');

  exportJson(): void {
    const blob = new Blob([this.store.exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plan-entrenamiento-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  triggerImport(): void {
    this.importInput().nativeElement.click();
  }

  onImportFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = this.store.importJson(String(reader.result));
      alert(ok ? 'Datos importados correctamente.' : 'El archivo no es un JSON válido de este plan.');
    };
    reader.readAsText(file);
    input.value = '';
  }

  resetAll(): void {
    if (confirm('¿Seguro? Se borrará TODO el progreso guardado en este navegador.')) {
      this.store.resetAll();
    }
  }
}
