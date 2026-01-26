import './index.css';
import r2wc from '@r2wc/react-to-web-component';
import App from './App';

// Define the custom element. Pass your component and specify its props.
const WebChatWidget = r2wc(App, {
  props: {
    initialMessage: 'string',
  },
});

// Register the custom element.
customElements.define('ai-chat-widget', WebChatWidget);
