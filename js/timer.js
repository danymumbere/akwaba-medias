// Module de chronomètre interactif pour la cellule
export class SessionTimer {
  constructor(displayElement, phaseElement) {
    this.displayElement = displayElement;
    this.phaseElement = phaseElement;
    this.timeLeft = 900; // 15 minutes par défaut
    this.timerId = null;
    this.isRunning = false;
  }

  start(onComplete) {
    if (this.isRunning) return;
    this.isRunning = true;
    this.timerId = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        this.updateDisplay();
        this.updatePhase();
      } else {
        this.stop();
        if (onComplete) onComplete();
      }
    }, 1000);
  }

  stop() {
    this.isRunning = false;
    clearInterval(this.timerId);
  }

  reset() {
    this.stop();
    this.timeLeft = 900;
    this.updateDisplay();
    if (this.phaseElement) {
      this.phaseElement.textContent = "Phase : Accroche & Icebreaker";
    }
  }

  updateDisplay() {
    if (!this.displayElement) return;
    const mins = Math.floor(this.timeLeft / 60);
    const secs = this.timeLeft % 60;
    this.displayElement.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  updatePhase() {
    if (!this.phaseElement) return;
    if (this.timeLeft > 600) {
      this.phaseElement.textContent = "Phase 1 : Accroche & Icebreaker (5 min)";
    } else if (this.timeLeft > 180) {
      this.phaseElement.textContent = "Phase 2 : Débat & Échanges (7 min)";
    } else {
      this.phaseElement.textContent = "Phase 3 : Synthèse & Prière (3 min)";
    }
  }
}
