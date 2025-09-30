import { trigger } from './utils/events';

let stats = {
    started: false,

    stats: {

    },

    start: () => {
        if (stats.started) return;

        let elements = document.querySelectorAll('[ux-stat\\:click]');
        for (let el of elements) {
            el.addEventListener('click', (e) => {
                let name = el.getAttribute('ux-stat:click') ?? '-';
                if (!stats.stats[name]) {
                    stats.stats[name] = 0;
                }
                stats.stats[name]++;
                trigger('ux.stat.click', { name, count: stats.stats[name] });
            });
        }

        elements = document.querySelectorAll('[ux-stat\\:scroll]');
        for (let el of elements) {
            console.log(el);
            el.addEventListener('scroll', (e) => {
                console.log(e);
                let name = el.getAttribute('ux-stat:scroll') ?? '-';
                if (!stats.stats[name]) {
                    stats.stats[name] = 0;
                }
                stats.stats[name]++;
                trigger('ux.stat.scroll', { name, count: stats.stats[name] });
                console.log(stats);
            });
        }
        stats.started = true;
    }
}

export { stats };