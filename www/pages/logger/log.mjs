const elementName = 'logger-log-page'
import {setPageTitle} from "../../system/core.mjs"

const template = document.createElement('template');
template.innerHTML = `

  
  <div id="container">
  </div>
`;

class Element extends HTMLElement {
  constructor() {
    super();

    setPageTitle("Hello World!")
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
  }

  disconnectedCallback() {
  }

}

window.customElements.define(elementName, Element);
export {Element, elementName as name}