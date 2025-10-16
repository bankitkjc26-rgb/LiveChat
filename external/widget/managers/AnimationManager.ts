import { DOMManager } from "./DOMManager";
import { StateManager } from "./StateManager";

// Singleton Animation Manager
export class AnimationManager {
  private static instance: AnimationManager;
  private domManager: DOMManager;
  private stateManager: StateManager;

  private constructor() {
    this.domManager = DOMManager.getInstance();
    this.stateManager = StateManager.getInstance();
  }

  public static getInstance(): AnimationManager {
    if (!AnimationManager.instance) {
      AnimationManager.instance = new AnimationManager();
    }
    return AnimationManager.instance;
  }

  public openWithAnimation(): void {
    this.domManager.showIframe();
  }

  public closeWithAnimation(): void {
    this.domManager.hideIframe();
  }

  public updateUI(): void {
    if (this.stateManager.isOpen()) {
      this.openWithAnimation();
    } else {
      this.closeWithAnimation();
    }
  }
}
