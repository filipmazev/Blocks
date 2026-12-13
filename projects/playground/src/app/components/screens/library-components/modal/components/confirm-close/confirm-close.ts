import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Button } from '@filip.mazev/blocks/forms';
import { Modal, ModalFooterDirective } from '@filip.mazev/blocks/modal';

@Component({
  selector: 'app-confirm-close',
  imports: [ModalFooterDirective, Button],
  templateUrl: './confirm-close.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './confirm-close.scss'
})
export class ConfirmClose extends Modal<string, undefined> {
  protected confirm(): void {
    this.modal?.close('confirm');
  }
}
