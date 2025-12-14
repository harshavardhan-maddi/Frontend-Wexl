import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app';

export default function bootstrap(context: BootstrapContext) {
  return bootstrapApplication(AppComponent, undefined, context);
}
