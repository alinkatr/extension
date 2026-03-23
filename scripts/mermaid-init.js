// media/mermaid-init.js
(function() {
    // Ждем загрузки DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMermaid);
    } else {
        initMermaid();
    }
    
    function initMermaid() {
        // Проверяем, есть ли Mermaid
        if (typeof mermaid !== 'undefined') {
            mermaid.initialize({
                startOnLoad: false,
                theme: 'default',
                securityLevel: 'loose',
                flowchart: {
                    useMaxWidth: true,
                    htmlLabels: true,
                    curve: 'basis'
                },
                sequence: {
                    useMaxWidth: true,
                    showSequenceNumbers: false
                }
            });
            
            // Инициализируем все диаграммы
            mermaid.run({
                querySelector: '.mermaid',
                suppressErrors: true
            }).catch(err => console.error('Mermaid error:', err));
        } else {
            console.warn('Mermaid not loaded');
        }
    }
    
    // Наблюдаем за динамическими изменениями
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length && typeof mermaid !== 'undefined') {
                const mermaidElements = document.querySelectorAll('.mermaid:not([data-processed])');
                if (mermaidElements.length) {
                    mermaid.run({
                        nodes: mermaidElements,
                        suppressErrors: true
                    }).catch(err => console.error('Mermaid error:', err));
                }
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();