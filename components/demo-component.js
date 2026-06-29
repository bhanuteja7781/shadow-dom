class DemoComponent extends HTMLElement {
  constructor() {
    super();

    const root = this.attachShadow({ mode: "open" });

    root.innerHTML = `
      <div class="target">Shadow A</div>
    `;
  }
}

customElements.define("demo-component", DemoComponent);
