import { Component } from '@angular/core';
import { TypePollution } from '../model/type-pollution';
import { FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { Card } from 'primeng/card';
import { InputText, InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { FileUploadModule } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { Pollution } from '../model/pollution';
import { RecapitulatifPollution } from '../recapitulatif-pollution/recapitulatif-pollution';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Message } from 'primeng/message';

@Component({
  selector: 'app-formulaire-pollution',
  imports: [Card, RecapitulatifPollution, ToastModule, 
    FormsModule,InputTextModule, ReactiveFormsModule, 
    HttpClientModule, InputText, SelectModule, Message,
    TextareaModule, DatePickerModule, InputNumberModule, 
    FileUploadModule, ButtonModule],
  templateUrl: './formulaire-pollution.html',
  styleUrl: './formulaire-pollution.css',
  standalone: true,
  providers: [MessageService]
})
export class FormulairePollution {
  
  constructor(private messageService: MessageService) {}

  isFormulaireValide:boolean = false;
  isSubmitted: boolean = false;
  typesPollution?:any;
  pollutionData?:Pollution;

  formPollution = new FormGroup({
      titre: new FormControl('', [ Validators.required ]),
      description: new FormControl('', [ Validators.required ]),
      typePollution: new FormControl(null, [ Validators.required ]),
      date: new FormControl(null, [ Validators.required ]),
      lieu: new FormControl('', [ Validators.required ]),
      latitude: new FormControl(null, [ Validators.required ]),
      longitude: new FormControl(null, [ Validators.required ]),
      image: new FormControl(null),
  });

  get titre() {
    return this.formPollution.get('titre');
  }

  get typePollution() {
    return this.formPollution.get('typePollution');
  }

  get description() {
    return this.formPollution.get('description');
  }

  get date() {
    return this.formPollution.get('date');
  }

  get lieu() {
    return this.formPollution.get('lieu');
  }

  get latitude() {
    return this.formPollution.get('latitude');
  }

  get longitude() {
    return this.formPollution.get('longitude');
  }

  ngOnInit() {
    this.typesPollution = Object.entries(TypePollution).map(([key, value]) => ({
      label: value,
      value: key,
    }));
  }

  onFileSelect(event: any) {
    const file = event.files[0];
    this.formPollution.get('image')?.setValue(file);
  }

  onSubmit() {
    this.isSubmitted = true;

    if (this.formPollution.valid) {

      this.pollutionData = new Pollution(
        this.formPollution.value.titre!,
        this.formPollution.value.typePollution!,
        this.formPollution.value.description!,
        this.formPollution.value.date!,
        this.formPollution.value.lieu!,
        this.formPollution.value.latitude!,
        this.formPollution.value.longitude!,
        this.formPollution.value.image!,
      );

      this.isFormulaireValide = true;
      this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Pollution déclarée' });

    } else {
      this.formPollution.markAllAsTouched(); // Pour forcer l'affichage des erreurs
    }
  }
}

