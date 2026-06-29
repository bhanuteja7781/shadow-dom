class WidgetBox extends HTMLElement {
  constructor() {
    super();

    const root = this.attachShadow({ mode: "open" });

    root.innerHTML = `
      <div class="target">Shadow B</div>
    `;
  }
}

customElements.define("widget-box", WidgetBox);
