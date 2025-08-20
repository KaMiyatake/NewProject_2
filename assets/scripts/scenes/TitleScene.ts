import { _decorator, Component, Node, Sprite, SpriteFrame, resources, UITransform, Widget, Label, Button, EventHandler, director, Color, Vec3 } from 'cc';
import { UIButton } from '../ui/UIButton';

const { ccclass, property } = _decorator;

@ccclass('TitleScene')
export class TitleScene extends Component {
    
    private backgroundNode: Node = null;
    private titleLogoNode: Node = null;
    private buttonContainer: Node = null;

    start() {
        this.createTitleScene();
    }

    private async createTitleScene() {
        // 背景の作成
        await this.createBackground();
        
        // タイトルロゴの作成
        this.createTitleLogo();
        
        // ボタンの作成
        this.createButtons();
    }

    private async createBackground() {
        this.backgroundNode = new Node('Background');
        const sprite = this.backgroundNode.addComponent(Sprite);
        
        // 背景画像の読み込み
        resources.load('textures/backgrounds/title_bg/spriteFrame', SpriteFrame, (err, spriteFrame) => {
            if (!err && spriteFrame) {
                sprite.spriteFrame = spriteFrame;
            }
        });
        
        // UITransformの設定
        const uiTransform = this.backgroundNode.getComponent(UITransform);
        uiTransform.setContentSize(1920, 1080);
        
        // Widgetで画面全体に配置
        const widget = this.backgroundNode.addComponent(Widget);
        widget.isAlignTop = true;
        widget.isAlignBottom = true;
        widget.isAlignLeft = true;
        widget.isAlignRight = true;
        widget.top = 0;
        widget.bottom = 0;
        widget.left = 0;
        widget.right = 0;
        widget.alignMode = Widget.AlignMode.ALWAYS;
        
        this.node.addChild(this.backgroundNode);
    }

    private createTitleLogo() {
        this.titleLogoNode = new Node('TitleLogo');
        const label = this.titleLogoNode.addComponent(Label);
        
        // タイトルテキストの設定
        label.string = 'Game Title';
        label.fontSize = 120;
        label.color = new Color(255, 255, 255, 255);
        
        // 位置設定
        const uiTransform = this.titleLogoNode.getComponent(UITransform);
        this.titleLogoNode.setPosition(0, 300, 0);
        
        this.node.addChild(this.titleLogoNode);
    }

    private createButtons() {
        this.buttonContainer = new Node('ButtonContainer');
        this.node.addChild(this.buttonContainer);
        
        // ボタン定義
        const buttonConfigs = [
            { text: 'New Game', callback: this.onNewGameClicked.bind(this), position: new Vec3(0, 100, 0) },
            { text: 'Continue', callback: this.onContinueClicked.bind(this), position: new Vec3(0, 20, 0) },
            { text: 'Settings', callback: this.onSettingsClicked.bind(this), position: new Vec3(0, -60, 0) },
            { text: 'Exit', callback: this.onExitClicked.bind(this), position: new Vec3(0, -140, 0) }
        ];
        
        // 各ボタンを作成
        buttonConfigs.forEach((config, index) => {
            this.createButton(config.text, config.callback, config.position);
        });
    }

    private createButton(text: string, callback: Function, position: Vec3) {
        const buttonNode = new Node(`Button_${text}`);
        const button = buttonNode.addComponent(Button);
        const uiTransform = buttonNode.getComponent(UITransform);
        
        // ボタンサイズ設定
        uiTransform.setContentSize(300, 60);
        
        // ボタン画像の設定（オプション）
        const sprite = buttonNode.addComponent(Sprite);
        resources.load('textures/ui/button_normal/spriteFrame', SpriteFrame, (err, spriteFrame) => {
            if (!err && spriteFrame) {
                button.normalSprite = spriteFrame;
            }
        });
        
        // ラベルの作成
        const labelNode = new Node('Label');
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.fontSize = 32;
        label.color = new Color(255, 255, 255, 255);
        
        // ラベルをボタンの子として追加
        buttonNode.addChild(labelNode);
        
        // クリックイベントの設定
        const eventHandler = new EventHandler();
        eventHandler.target = this.node;
        eventHandler.component = 'TitleScene';
        eventHandler.handler = callback.name;
        button.clickEvents.push(eventHandler);
        
        // 位置設定
        buttonNode.setPosition(position);
        
        this.buttonContainer.addChild(buttonNode);
    }

    // ボタンイベントハンドラー
    public onNewGameClicked() {
        console.log('新規ゲーム開始');
        // ゲームシーンへの遷移処理
        // director.loadScene('GameScene');
    }

    public onContinueClicked() {
        console.log('続きから開始');
        // セーブデータ読み込み処理
    }

    public onSettingsClicked() {
        console.log('設定画面');
        // 設定画面への遷移処理
    }

    public onExitClicked() {
        console.log('ゲーム終了');
        // アプリケーション終了処理
    }
}
