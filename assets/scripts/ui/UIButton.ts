import { _decorator, Component, Node, Button, Sprite, Label, Color, Tween, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('UIButton')
export class UIButton extends Component {
    
    private button: Button = null;
    private originalScale: Vec3 = new Vec3(1, 1, 1);

    start() {
        this.button = this.getComponent(Button);
        this.setupButtonEffects();
    }

    private setupButtonEffects() {
        if (!this.button) return;
        
        // ボタンのホバー効果
        this.node.on(Button.EventType.CLICK, this.onButtonClick, this);
    }

    private onButtonClick() {
        // クリック時のアニメーション効果
        Tween.stopAllByTarget(this.node);
        
        this.node.setScale(0.95, 0.95, 1);
        
        Tween.tween(this.node)
            .to(0.1, { scale: this.originalScale })
            .start();
    }
}
