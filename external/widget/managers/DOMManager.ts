import { WidgetElements, WidgetSetting } from "../types/widget.types";
import containerStyles from "../styles/container.module.css";
import buttonStyles from "../styles/button.module.css";
import iframeContainerStyles from "../styles/iframeContainer.module.css";
import iframeStyles from "../styles/iframe.module.css";
import iconStyles from "../styles/icon.module.css";

// Singleton DOM Manager
export class DOMManager {
  private static instance: DOMManager;
  private elements: WidgetElements;
  private iframeUrl: string | null;

  private constructor() {
    this.elements = {
      container: null,
      iframeContainer: null,
      iframe: null,
      chatButton: null,
    };

    this.iframeUrl = null;
  }

  public static getInstance(): DOMManager {
    if (!DOMManager.instance) {
      DOMManager.instance = new DOMManager();
    }
    return DOMManager.instance;
  }

  public setIframeUrl(iframeUrl: string): void {
    this.iframeUrl = iframeUrl;
  }

  public createElement(setting: WidgetSetting): void {
    if (this.elements.container) return; // Đã tạo rồi

    this.createContainer(setting);
    this.createIframeContainer();
    this.createIframe();
    this.createChatButton(setting);
    this.assembleElements();
    this.mountToDOM();
  }

  private createContainer(setting: WidgetSetting): void {
    this.elements.container = document.createElement("div");
    this.elements.container.className = containerStyles.container;

    // Apply positioning ngay lúc tạo
    this.elements.container.style.position = "fixed";
    this.elements.container.style.bottom = `${setting.positionBottomSpacing}px`;

    if (setting.positionAlignTo === "left") {
      this.elements.container.style.left = `${setting.positionSideSpacing}px`;
      this.elements.container.style.right = "auto";
    } else {
      this.elements.container.style.right = `${setting.positionSideSpacing}px`;
      this.elements.container.style.left = "auto";
    }
  }

  private createIframeContainer(): void {
    this.elements.iframeContainer = document.createElement("div");
    this.elements.iframeContainer.className = iframeContainerStyles.iframeContainer;
  }

  private createIframe(): void {
    if (!this.iframeUrl) return;
    this.elements.iframe = document.createElement("iframe");
    this.elements.iframe.src = this.iframeUrl;
    this.elements.iframe.title = "KLIVE WIDGET";
    this.elements.iframe.className = iframeStyles.iframe;
    this.elements.iframe.setAttribute("frameborder", "0");
  }

  private createChatButton(setting: WidgetSetting): void {
    this.elements.chatButton = document.createElement("button");
    if (setting.minimizedWindow === "bar") {
      this.elements.chatButton.className = buttonStyles.bar;
    } else {
      this.elements.chatButton.className = buttonStyles.bubble;
    }
    this.elements.chatButton.innerHTML = this.getChatButtonHTML(setting);
    this.elements.chatButton.style.backgroundColor = setting.themeColor;
    this.elements.chatButton.style.borderColor = setting.themeColor;
    this.elements.chatButton.style.color = "white";
  }

  private getChatButtonHTML(setting: WidgetSetting): string {
    if (setting.minimizedWindow === "bar") {
      const logoHTML = setting.logoUrl
        ? `<img src="${setting.logoUrl}" alt="Logo" class="${iconStyles.icon}" style="width: 24px; height: 24px; border-radius: 50%; object-fit: cover;" />`
        : `<svg class="${iconStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>`;

      const titleText = setting.barTitle || "Chat với chúng tôi";

      return `
        ${logoHTML}
        <span>${titleText}</span>
      `;
    } else {
      // Dạng bubble
      if (setting.logoUrl) {
        // Logo chiếm full bubble, không có padding
        return `<img src="${setting.logoUrl}" alt="Logo" style="width: 100%; height: 100%;  object-fit: cover;" />`;
      } else {
        // Không có logo thì hiển thị icon với padding
        return `<svg class="${iconStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="2" 
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>`;
      }
    }
  }

  private assembleElements(): void {
    if (
      !this.elements.container ||
      !this.elements.iframeContainer ||
      !this.elements.iframe ||
      !this.elements.chatButton
    )
      return;

    this.elements.iframeContainer.appendChild(this.elements.iframe);
    this.elements.container.appendChild(this.elements.iframeContainer);
    this.elements.container.appendChild(this.elements.chatButton);
  }

  private mountToDOM(): void {
    if (this.elements.container) {
      document.body.appendChild(this.elements.container);
    }
  }

  public showIframe(): void {
    if (!this.elements.iframeContainer) return;

    // Show container first
    this.elements.iframeContainer.style.display = "block";

    // Add open class for CSS animation
    this.elements.iframeContainer.classList.add(iframeContainerStyles.open);

    this.hideChatButton();
  }

  public hideIframe(): void {
    if (!this.elements.iframeContainer || !this.elements.chatButton) return;

    // Add closing class for CSS animation
    this.elements.iframeContainer.classList.add(iframeContainerStyles.closing);
    this.elements.iframeContainer.classList.remove(iframeContainerStyles.open);

    // Remove closing class and hide after animation completes
    setTimeout(() => {
      if (!this.elements.iframeContainer) return;
      this.elements.iframeContainer.classList.remove(iframeContainerStyles.closing);
      this.elements.iframeContainer.style.display = "none";
      this.showChatButton();
    }, 300);
  }

  public hideChatButton(): void {
    if (!this.elements.chatButton) return;

    // Add hidden class for CSS animation và set display none
    this.elements.chatButton.classList.add(buttonStyles.hidden);
  }

  public showChatButton(): void {
    if (!this.elements.chatButton) return;

    // Remove hidden class for CSS animation và restore display
    this.elements.chatButton.classList.remove(buttonStyles.hidden);
    this.elements.chatButton.style.display = "flex";
  }

  public addClickListener(callback: () => void): void {
    this.elements.chatButton?.addEventListener("click", callback);
  }
}
