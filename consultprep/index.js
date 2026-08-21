import { registerRootComponent } from 'expo';
import App from './App';

if (global.ErrorUtils) {
  const prevHandler = global.ErrorUtils.getGlobalHandler();
  global.ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.error('CRASH:', error?.message);
    console.error('STACK:', error?.stack);
    if (prevHandler) prevHandler(error, isFatal);
  });
}

registerRootComponent(App);
