import { signal } from '@angular/core';

import type { ToastRef, ToastrGlobalSettingsService, ToastrService } from '@filip.mazev/blocks/toastr';

import { IFileUploadRequest } from '@forms/interfaces/ifile-upload-request.interface';
import { IFileUploadToastData } from '@forms/interfaces/ifile-upload-toast-data.interface';

import { FileUploadSession } from './file-upload-session';

describe('FileUploadSession retries and visible failures', () => {
  let session: FileUploadSession;
  let requests: IFileUploadRequest[];
  let queueToast: jasmine.Spy;
  let close: jasmine.Spy;

  beforeEach(() => {
    requests = [];
    close = jasmine.createSpy('close');
    queueToast = jasmine.createSpy('queueToast').and.returnValue({
      close,
      patch: jasmine.createSpy('patch'),
      config: signal({ durationInMs: 0 }),
      state: signal('open'),
      data: signal(undefined)
    } as unknown as ToastRef<IFileUploadToastData, undefined>);
    session = new FileUploadSession(
      {
        upload: (request) => {
          requests.push(request);
        },
        notifications: { success: false }
      },
      { queueToast } as unknown as ToastrService,
      { durationInMs: signal(5000), showProgressBar: signal(false) } as unknown as ToastrGlobalSettingsService,
      null
    );
  });

  afterEach(() => session.destroy());

  it('retries only failed files, grouped by original batch, without restarting active or successful siblings', () => {
    session.select([new File(['a'], 'a.txt'), new File(['b'], 'b.txt'), new File(['c'], 'c.txt')], {
      multiple: true,
      acceptedTypes: []
    });
    session.start();
    requests[0].files[0].complete();
    requests[0].files[1].fail();
    session.select([new File(['d'], 'd.txt')], { acceptedTypes: [], startMode: 'automatic' });
    requests[1].files[0].fail();
    session.retryAll();

    expect(requests.length).toBe(4);
    expect(requests.slice(2).every((request) => request.retry)).toBeTrue();
    expect(requests.slice(2).map((request) => request.files.map((file) => file.file.name))).toEqual([['d.txt'], ['b.txt']]);
    expect(session.files().find((file) => file.file.name === 'a.txt')?.status).toBe('uploaded');
    expect(requests[0].files[2].signal.aborted).toBeFalse();

    session.retryAll();

    expect(requests.length).toBe(4);
  });

  it('suppresses failure toasts only when every retryable failed file is visible', () => {
    const view = {};

    session.select([new File(['a'], 'a.txt'), new File(['b'], 'b.txt')], { multiple: true, acceptedTypes: [] });
    session.start();
    session.setVisibleFiles(
      view,
      requests[0].files.map((file) => file.id)
    );
    requests[0].files.forEach((file) => file.fail());

    expect(queueToast).not.toHaveBeenCalled();

    session.setVisibleFiles(view, [requests[0].files[0].id]);

    expect(queueToast).toHaveBeenCalledTimes(1);

    session.setVisibleFiles(
      view,
      requests[0].files.map((file) => file.id)
    );

    expect(close).toHaveBeenCalled();
  });

  it('combines visible rows from multiple views and releases each view independently', () => {
    const first = {};
    const second = {};

    session.select([new File(['a'], 'a.txt'), new File(['b'], 'b.txt')], { multiple: true, acceptedTypes: [] });
    session.start();
    session.setVisibleFiles(first, [requests[0].files[0].id]);
    session.setVisibleFiles(second, [requests[0].files[1].id]);
    requests[0].files.forEach((file) => file.fail());

    expect(queueToast).not.toHaveBeenCalled();

    session.setVisibleFiles(first, []);

    expect(queueToast).toHaveBeenCalledTimes(1);
  });

  it('retains determinate failure progress and resets it for the next attempt', () => {
    session.select([new File(['a'], 'a.txt')], { acceptedTypes: [], startMode: 'automatic' });
    requests[0].files[0].reportProgress(63);
    requests[0].files[0].fail();

    expect(session.files()[0].progress).toBe(63);

    session.retryAll();

    expect(session.files()[0].progress).toBe(0);
    expect(session.files()[0].status).toBe('uploading');

    requests[0].files[0].complete();

    expect(session.files()[0].status).toBe('uploading');

    requests[1].files[0].reportProgress(undefined);

    expect(session.files()[0].progress).toBeUndefined();
  });
});
