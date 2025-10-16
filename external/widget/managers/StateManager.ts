import { WidgetState } from "../types/widget.types";

// Singleton State Manager
export class StateManager {
  private static instance: StateManager;
  private state: WidgetState;

  private constructor() {
    this.state = {
      isOpen: false,
      mounted: false,
    };
  }

  public static getInstance(): StateManager {
    if (!StateManager.instance) {
      StateManager.instance = new StateManager();
    }
    return StateManager.instance;
  }

  public getState(): WidgetState {
    return { ...this.state }; // Return copy để tránh mutation
  }

  public setState(newState: Partial<WidgetState>): void {
    this.state = { ...this.state, ...newState };
  }

  public isOpen(): boolean {
    return this.state.isOpen;
  }

  public isMounted(): boolean {
    return this.state.mounted;
  }

  public toggleOpen(): void {
    this.state.isOpen = !this.state.isOpen;
  }

  public setOpen(isOpen: boolean): void {
    this.state.isOpen = isOpen;
  }

  public setMounted(mounted: boolean): void {
    this.state.mounted = mounted;
  }

  public reset(): void {
    this.state = {
      isOpen: false,
      mounted: false,
    };
  }
}
