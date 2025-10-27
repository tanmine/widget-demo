(function() {
    const WIDGET_ID = 'ai-chatbot-widget';
    const IFRAME_ID = 'ai-chatbot-iframe';
    const TOGGLE_BUTTON_ID = 'ai-chatbot-toggle-button';
    const WIDGET_URL = 'http://localhost:8000/widget.html';

    let isWidgetOpen = false;
    let widgetIframe = null;
    let toggleButton = null;

    function createToggleButton() {
        toggleButton = document.createElement('button');
        toggleButton.id = TOGGLE_BUTTON_ID;
        toggleButton.innerHTML = '<span style="font-size:24px;">💬</span>';
        Object.assign(toggleButton.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            zIndex: '9999',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '1.5em',
            transition: 'transform 0.2s ease'
        });
        toggleButton.addEventListener('click', toggleWidget);
        document.body.appendChild(toggleButton);
    }

    function createChatbotIframe() {
        widgetIframe = document.createElement('iframe');
        widgetIframe.id = IFRAME_ID;
        widgetIframe.src = WIDGET_URL;
        widgetIframe.frameBorder = '0';
        widgetIframe.allowTransparency = 'true';
        Object.assign(widgetIframe.style, {
            position: 'fixed',
            bottom: '90px',
            right: '20px',
            width: '350px',
            height: '450px',
            borderRadius: '10px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
            zIndex: '9998',
            opacity: '0',
            visibility: 'hidden',
            transform: 'scale(0.8)',
            transformOrigin: 'bottom right',
            transition: 'all 0.3s ease-in-out'
        });
        document.body.appendChild(widgetIframe);
    }

    function toggleWidget() {
        isWidgetOpen = !isWidgetOpen;
        if (isWidgetOpen) {
            Object.assign(widgetIframe.style, {
                opacity: '1',
                visibility: 'visible',
                transform: 'scale(1)'
            });
            toggleButton.innerHTML = '<span style="font-size:24px;">✖</span>';
            toggleButton.style.transform = 'rotate(90deg)';
        } else {
            Object.assign(widgetIframe.style, {
                opacity: '0',
                visibility: 'hidden',
                transform: 'scale(0.8)'
            });
            toggleButton.innerHTML = '<span style="font-size:24px;">LEL</span>';
            toggleButton.style.transform = 'rotate(0deg)';
        }
    }

    function init() {
        if (!document.getElementById(TOGGLE_BUTTON_ID)) {
            createToggleButton();
            createChatbotIframe();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();