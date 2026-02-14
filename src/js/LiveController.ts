import type { HuesCore } from "./HuesCore.svelte";

export default class LiveController {
  core: HuesCore;
  enabled: boolean;

  private pointerHandler: (event: PointerEvent) => void;
  private wheelHandler: (event: WheelEvent) => void;

  constructor(core: HuesCore) {
    this.core = core;
    this.enabled = false;

    this.pointerHandler = this.onPointerDown.bind(this);
    this.wheelHandler = this.onWheel.bind(this);
  }

  enable() {
    if (this.enabled) {
      return;
    }
    this.enabled = true;
    window.addEventListener("pointerdown", this.pointerHandler);
    window.addEventListener("wheel", this.wheelHandler, { passive: false });
  }

  disable() {
    if (!this.enabled) {
      return;
    }
    this.enabled = false;
    window.removeEventListener("pointerdown", this.pointerHandler);
    window.removeEventListener("wheel", this.wheelHandler);
  }

  onPointerDown(event: PointerEvent) {
    if (!this.core.liveMode) {
      return;
    }
    if (event.pointerType !== "touch" && event.button !== 0) {
      return;
    }
    this.core.triggerBeat();
  }

  onWheel(event: WheelEvent) {
    if (!this.core.liveMode) {
      return;
    }
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.05 : 0.05;
    this.core.setEnergy(this.core.liveEnergy + delta);
  }
}
