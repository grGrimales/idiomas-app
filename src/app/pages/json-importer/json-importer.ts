import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PhrasesService } from '../../services/phrases.service';

@Component({
    selector: 'app-json-importer',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './json-importer.html',
})
export class JsonImporterComponent {
    jsonInput: string = '';
    statusMessage: string = '';
    isError: boolean = false;
    isLoading: boolean = false;

    constructor(private phrasesService: PhrasesService) { }

    submitJson() {
        if (!this.jsonInput.trim()) return;

        this.isLoading = true;
        this.statusMessage = '';
        this.isError = false;

        try {
            // Validamos que sea un JSON válido antes de enviar
            const parsedData = JSON.parse(this.jsonInput);

            this.phrasesService.importPhrasesBulk(parsedData).subscribe({
                next: (response) => {
                    this.statusMessage = '¡Importación exitosa!';
                    this.isError = false;
                    this.isLoading = false;
                    // this.jsonInput = ''; // Limpiar el campo
                    console.log('Respuesta:', response);
                },
                error: (err) => {
                    console.error(err);
                    this.statusMessage = 'Error al enviar los datos al servidor.';
                    this.isError = true;
                    this.isLoading = false;
                }
            });

        } catch (e) {
            this.statusMessage = 'El texto ingresado no es un JSON válido.';
            this.isError = true;
            this.isLoading = false;
        }
    }
}