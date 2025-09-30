import { sound } from './sound.js';

let input = {
    started: false,
    
    start: () => {
        if (input.started) return;

        let elements = document.querySelectorAll('input[type="checkbox"]');
        for (let el of elements) {
            el.addEventListener('change', (e) => {
                if (e.target.checked) {
                    sound.play('switch', 'on');
                } else {
                    sound.play('switch', 'off');
                }
            });
        }
    }
}

export { input };