import { trigger } from './utils/events';
import { input } from './input.js';
import { stats } from './stats.js';

let UX = {
    started: false,

    start: () => {
        if (UX.started) return;

        trigger('ux.starting');

        UX.started = true;

        console.log(document.body);
        console.log('UX module started')

        input.start();
        stats.start();

        trigger('ux.started');
    }
}

export default UX;