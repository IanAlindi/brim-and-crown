/** A tiny damped spring for hanging hats (stiffness 120, damping 14, max 6°). Settles in about 0.6 s. */
export class Spring {
  angle = 0;
  velocity = 0;
  constructor(public stiffness = 120, public damping = 14, public max = 6) {}
  impulse(v: number) { this.velocity += v; }
  step(dt: number, force = 0) {
    const a = -this.stiffness * this.angle - this.damping * this.velocity + force;
    this.velocity += a * dt;
    this.angle += this.velocity * dt;
    if (this.angle > this.max) { this.angle = this.max; this.velocity *= -0.3; }
    if (this.angle < -this.max) { this.angle = -this.max; this.velocity *= -0.3; }
    return this.angle;
  }
  get resting() { return Math.abs(this.angle) < 0.01 && Math.abs(this.velocity) < 0.01; }
}
