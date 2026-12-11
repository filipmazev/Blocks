import type { Signal, WritableSignal } from '@angular/core';

import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { IUtilityExample } from '@playground/components/screens/utilities/interfaces/iutility-example.interface';

import { BxBorderDirective } from '@filip.mazev/blocks/core';
import { Button, SearchInput } from '@filip.mazev/blocks/forms';
import { Icon } from '@filip.mazev/blocks/icons';
import { Alert, Card, Grid, PageContainer, PageHeader, Stack, Tag } from '@filip.mazev/blocks/primitives';

import { InfiniteScrollExamples } from '@playground/components/screens/library-components/infinite-scroll-examples/infinite-scroll-examples';
import { UTILITY_EXAMPLES } from '@playground/components/screens/utilities/constants/utility-catalog.constants';
import { Readme } from '@playground/components/shared/readme/readme';

@Component({
  selector: 'app-utilities',
  imports: [
    BxBorderDirective,
    JsonPipe,
    PageContainer,
    PageHeader,
    Alert,
    Button,
    Card,
    Grid,
    Icon,
    Readme,
    RouterLink,
    SearchInput,
    Stack,
    Tag,
    InfiniteScrollExamples
  ],
  templateUrl: './utilities.html',
  styleUrl: './utilities.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Utilities {
  protected readonly borderDemo: WritableSignal<IBorderConfig | undefined> = signal<IBorderConfig | undefined>(undefined);

  protected readonly query: WritableSignal<string> = signal('');

  protected readonly examples: Signal<readonly IUtilityExample[]> = computed(() => {
    const term = this.query().trim().toLowerCase();

    return UTILITY_EXAMPLES.filter((entry) => !term || `${entry.title} ${entry.description} ${entry.symbol}`.toLowerCase().includes(term));
  });
}
