document.querySelectorAll('[data-project]').forEach((card) => { // find every card containing information
    const buttons = card.querySelectorAll('.tab-btn'); // grab buttons
    const panels = card.querySelectorAll('[data-panel]'); // grab information

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab; // listen for click on each button

            buttons.forEach((b) => b.classList.toggle('is-active', b === btn)); // update styling if is-active is true
            panels.forEach((panel) => {
                panel.hidden = panel.dataset.panel !== target; // show the matching panel and not the others 
            });
        });
    });
});