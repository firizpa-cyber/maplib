import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WA_IS_ANDROID, WA_IS_IOS } from '@ng-web-apis/platform';
import {
  TUI_ANDROID_LOADER,
  TUI_PULL_TO_REFRESH_COMPONENT,
  TUI_PULL_TO_REFRESH_LOADED,
  TuiPullToRefresh,
} from '@taiga-ui/addon-mobile';
import { TuiButton, TuiNotificationService } from '@taiga-ui/core';
import { Subject } from 'rxjs';
import { MapComponent } from '@maplibre/ngx-maplibre-gl';

@Component({
  selector: 'app',
  imports: [TuiPullToRefresh, MapComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: WA_IS_IOS,
      useValue: false,
    },
    {
      provide: WA_IS_ANDROID,
      useValue: true,
    },
    {
      provide: TUI_PULL_TO_REFRESH_COMPONENT,
      useValue: TUI_ANDROID_LOADER,
    },
    {
      provide: TUI_PULL_TO_REFRESH_LOADED,
      useClass: Subject,
    },
  ],
})
export class App {
  private readonly alerts = inject(TuiNotificationService);
  private readonly loaded$ = inject<Subject<void>>(TUI_PULL_TO_REFRESH_LOADED);

  protected onPull(): void {
    this.alerts.open('Loading...').subscribe();
  }

  protected finishLoading(): void {
    this.loaded$.next();
  }
}
