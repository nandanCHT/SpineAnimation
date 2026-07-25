import { Container, Application } from "pixi.js";
import { Spine } from "pixi-spine";

export class Wrapper extends Container {
  private app: Application;
  private coin: Spine;

  constructor(app: Application, spineData: any) {
    super();
    this.app = app;
    this.coin = new Spine(spineData.spineData);
    this.coin.scale.set(0.4);
    this.centerCoin();
    if (this.coin.state.hasAnimation("idle")) {
      this.coin.state.setAnimation(0, "idle", true);
    }
    this.addChild(this.coin);
  }

  public centerCoin() {
    const bounds = this.coin.getBounds();
    this.coin.pivot.set(
      bounds.x + bounds.width / 2,
      bounds.y + bounds.height / 2,
    );

    this.coin.position.set(
      this.app.screen.width / 5,
      this.app.screen.height / 1,
    );
  }

  public playCoin() {
    if (this.coin.state.hasAnimation("Def_to_Risk")) {
      this.coin.state.setAnimation(0, "Def_to_Risk", false);
      this.coin.state.addAnimation(0, "idle", true, 0);
    }
  }

  public resize() {
    this.centerCoin();
  }
}
