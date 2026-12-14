
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'

function MyApp() {

    return (
        <div>
            <h1>Custom App!</h1>
        </div>
    );
}

// JSX approach
const anotherElement = (
    <a href="https://google.com" target="_blank">
        Visit Google
    </a>
);

const anotherUser = "Chai aur code"

// React.createElement approach
const reactElement = React.createElement(
    'a',
    {href: 'https://google.com',
        target: '_blank',
        rel: 'noopener noreferrer'
    },
    'Click me to visit Google',
    ' ', anotherUser
);

const root = createRoot(document.getElementById('root')).render(
  reactElement
);

